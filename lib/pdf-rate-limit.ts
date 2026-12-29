import { createHmac } from "node:crypto";

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 12;
const WINDOW_TTL_SECONDS = 65;

const RATE_LIMIT_SCRIPT = [
  "local count = redis.call('INCR', KEYS[1])",
  "if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end",
  "return count",
].join("\n");

/**
 * Shared, atomic PDF rate limit backed by Upstash Redis REST.
 * Vercel overwrites x-forwarded-for with the visitor's public IP.
 * Only a keyed HMAC of that address is stored in Redis.
 */
/**
 * Credential pairs to try, in order. Vercel Marketplace Redis injects
 * KV_REST_API_* (Preview, provider-managed and verified working);
 * Production is configured with UPSTASH_REDIS_*. A pair is only attempted
 * when its URL parses as HTTPS. Only clear authentication failures
 * (401/403) fall through to the next pair; network errors and other
 * Redis errors fail closed immediately without switching databases
 * (which would split the counters and weaken the limit).
 */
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

export async function isPdfRateLimited(request: Request): Promise<boolean> {
  const pairs = envPairs();
  if (pairs.length === 0) {
    throw new Error("PDF rate limiting is not configured.");
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim();
  if (!ip || ip.length > 128) {
    throw new Error("Trusted client IP is unavailable.");
  }

  const window = Math.floor(Date.now() / WINDOW_MS);
  let lastError: Error | null = null;

  for (const { url, token } of pairs) {
    const ipHash = createHmac("sha256", token).update(ip).digest("hex");
    const key = `quickcv:pdf:${ipHash}:${window}`;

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
          "1",
          key,
          String(WINDOW_TTL_SECONDS),
        ]),
        cache: "no-store",
        signal: AbortSignal.timeout(2_500),
      });
    } catch (error) {
      // Transient network/DNS/timeout failures must NOT silently switch
      // databases: that would split counters across stores and weaken
      // the limit. Fail closed immediately (caller returns 503).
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
    if (
      !payload ||
      typeof payload !== "object" ||
      !("result" in payload) ||
      (typeof payload.result !== "number" && typeof payload.result !== "string")
    ) {
      throw new Error("Upstash returned an invalid rate-limit response.");
    }

    const count = Number(payload.result);
    if (!Number.isSafeInteger(count) || count < 1) {
      throw new Error("Upstash returned an invalid request count.");
    }

    return count > MAX_REQUESTS_PER_WINDOW;
  }

  throw lastError ?? new Error("PDF rate limiting is not configured.");
}
