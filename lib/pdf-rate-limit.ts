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
export async function isPdfRateLimited(request: Request): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) {
    throw new Error("PDF rate limiting is not configured.");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("UPSTASH_REDIS_REST_URL is invalid.");
  }
  if (parsedUrl.protocol !== "https:") {
    throw new Error("Upstash Redis REST URL must use HTTPS.");
  }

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
