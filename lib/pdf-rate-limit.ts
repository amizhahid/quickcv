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
 * Resolve the Upstash credentials pair to use. Production is configured
 * with UPSTASH_REDIS_REST_*; Vercel Marketplace Redis (Preview) injects
 * KV_REST_API_*. A pair is only used when its URL parses as HTTPS, so a
 * stale/invalid primary entry falls through to the Marketplace pair
 * instead of failing every request.
 */
function envPair(): { url: string; token: string } {
  const candidates: [string | undefined, string | undefined][] = [
    [process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN],
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN],
  ];
  let sawInvalid = false;
  for (const [rawUrl, rawToken] of candidates) {
    const url = rawUrl?.trim().replace(/\/$/, "");
    const token = rawToken?.trim();
    if (!url || !token) continue;
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "https:") return { url, token };
      sawInvalid = true;
    } catch {
      sawInvalid = true;
    }
  }
  throw new Error(sawInvalid ? "Upstash Redis REST URL is invalid." : "PDF rate limiting is not configured.");
}

export async function isPdfRateLimited(request: Request): Promise<boolean> {
  const { url, token } = envPair();

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim();
  if (!ip || ip.length > 128) {
    throw new Error("Trusted client IP is unavailable.");
  }

  const ipHash = createHmac("sha256", token).update(ip).digest("hex");
  const window = Math.floor(Date.now() / WINDOW_MS);
  const key = `quickcv:pdf:${ipHash}:${window}`;

  const response = await fetch(url, {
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
