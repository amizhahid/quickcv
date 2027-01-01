import { createHmac } from "node:crypto";

const DAY_TTL_SECONDS = 172800; // 48h, covers UTC day boundary
const DEFAULT_IP_LIMIT = 10;
const DEFAULT_GLOBAL_LIMIT = 280; // 3 free models * ~100/day minus safety margin

const RATE_LIMIT_SCRIPT = [
  "local ip = redis.call('INCR', KEYS[1])",
  "if ip == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end",
  "local g = redis.call('INCR', KEYS[2])",
  "if g == 1 then redis.call('EXPIRE', KEYS[2], ARGV[1]) end",
  "return {ip, g}",
].join("\n");

function envPairs(): { url: string; token: string }[] {
  const candidates: [string | undefined, string | undefined][] = [
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN],
    [process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN],
  ];
  const pairs: { url: string; token: string }[] = [];
  for (const [rawUrl, rawToken] of candidates) {
    const url = rawUrl?.trim().replace(/\/$/, "");
    const token = rawToken?.trim();
    if (!url || !token) continue;
    try {
      if (new URL(url).protocol === "https:") pairs.push({ url, token });
    } catch {
      /* try next candidate */
    }
  }
  return pairs;
}

export type AiRateLimitResult = { limited: false } | { limited: true; reason: "ip" | "global" };

function dayBucket(now = Date.now()): string {
  return new Date(now).toISOString().slice(0, 10);
}

function readInt(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

export function getAiLimits() {
  return {
    ipLimit: readInt(process.env.AI_IP_DAILY_LIMIT, DEFAULT_IP_LIMIT),
    globalLimit: readInt(process.env.AI_GLOBAL_DAILY_LIMIT, DEFAULT_GLOBAL_LIMIT),
  };
}

/**
 * Shared atomic AI rate limit backed by Upstash Redis REST.
 * Counts per-IP (HMAC'd) and global daily usage. Fails closed when
 * the limiter is not configured or unavailable.
 */
export async function checkAiRateLimit(request: Request): Promise<AiRateLimitResult> {
  const pairs = envPairs();
  if (pairs.length === 0) {
    throw new Error("AI rate limiting is not configured.");
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim();
  if (!ip || ip.length > 128) {
    throw new Error("Trusted client IP is unavailable.");
  }

  const { ipLimit, globalLimit } = getAiLimits();
  const day = dayBucket();
  let lastError: Error | null = null;

  for (const { url, token } of pairs) {
    const ipHash = createHmac("sha256", token).update(ip).digest("hex");
    const ipKey = `quickcv:ai:ip:${ipHash}:${day}`;
    const globalKey = `quickcv:ai:global:${day}`;

    let response: Response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          "EVAL",
          RATE_LIMIT_SCRIPT,
          "2",
          ipKey,
          globalKey,
          String(DAY_TTL_SECONDS),
        ]),
        cache: "no-store",
        signal: AbortSignal.timeout(2_500),
      });
    } catch (error) {
      throw error instanceof Error ? error : new Error("Upstash fetch failed.");
    }

    if (response.status === 401 || response.status === 403) {
      lastError = new Error(`Upstash rate limiter returned HTTP ${response.status}.`);
      continue;
    }
    if (!response.ok) {
      throw new Error(`Upstash rate limiter returned HTTP ${response.status}.`);
    }

    const payload: unknown = await response.json();
    if (!payload || typeof payload !== "object" || !("result" in payload) || !Array.isArray((payload as { result: unknown }).result)) {
      throw new Error("Upstash returned an invalid rate-limit response.");
    }

    const [ipCountRaw, globalCountRaw] = (payload as { result: unknown[] }).result;
    const ipCount = Number(ipCountRaw);
    const globalCount = Number(globalCountRaw);
    if (!Number.isSafeInteger(ipCount) || ipCount < 1 || !Number.isSafeInteger(globalCount) || globalCount < 1) {
      throw new Error("Upstash returned an invalid request count.");
    }

    if (ipCount > ipLimit) return { limited: true, reason: "ip" };
    if (globalCount > globalLimit) return { limited: true, reason: "global" };
    return { limited: false };
  }

  throw lastError ?? new Error("AI rate limiting is not configured.");
}
