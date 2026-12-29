import test from "node:test";
import assert from "node:assert/strict";
import { isPdfRateLimited } from "../lib/pdf-rate-limit.ts";

const KV_URL = "https://kv.example.upstash.io";
const KV_TOKEN = "kv-token-for-tests";
const MANUAL_URL = "https://manual.example.upstash.io";
const MANUAL_TOKEN = "manual-token-for-tests";
const ENV_KEYS = ["KV_REST_API_URL", "KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"];

function request(ip = "203.0.113.7") {
  return new Request("http://localhost/api/pdf", {
    method: "POST",
    headers: { "x-forwarded-for": ip },
  });
}

function okResponse(count) {
  return new Response(JSON.stringify({ result: count }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

/** Run fn with a controlled env + mocked fetch, restoring both afterwards. */
async function withEnv(env, fetchImpl, fn) {
  const saved = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
  const oldFetch = globalThis.fetch;
  for (const k of ENV_KEYS) delete process.env[k];
  Object.assign(process.env, env);
  globalThis.fetch = fetchImpl;
  try {
    return await fn();
  } finally {
    for (const k of ENV_KEYS) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
    globalThis.fetch = oldFetch;
  }
}

/** Mock Upstash REST: increments a per-key counter, like the Lua script. */
function countingFetch(calls) {
  const counters = new Map();
  return async (url) => {
    calls.push(String(url));
    return okResponse(1);
  };
}

test("valid KV credentials are used when present", async () => {
  const calls = [];
  const limited = await withEnv(
    { KV_REST_API_URL: KV_URL, KV_REST_API_TOKEN: KV_TOKEN },
    countingFetch(calls),
    () => isPdfRateLimited(request()),
  );
  assert.equal(limited, false);
  assert.deepEqual(calls, [KV_URL]);
});

test("manual Upstash credentials are used when KV is absent", async () => {
  const calls = [];
  const limited = await withEnv(
    { UPSTASH_REDIS_REST_URL: MANUAL_URL, UPSTASH_REDIS_REST_TOKEN: MANUAL_TOKEN },
    countingFetch(calls),
    () => isPdfRateLimited(request()),
  );
  assert.equal(limited, false);
  assert.deepEqual(calls, [MANUAL_URL]);
});

test("authentication failure (403) falls back to the next credential pair", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(String(url));
    if (String(url) === KV_URL) return new Response("forbidden", { status: 403 });
    return okResponse(1);
  };
  const limited = await withEnv(
    {
      KV_REST_API_URL: KV_URL, KV_REST_API_TOKEN: KV_TOKEN,
      UPSTASH_REDIS_REST_URL: MANUAL_URL, UPSTASH_REDIS_REST_TOKEN: MANUAL_TOKEN,
    },
    fetchImpl,
    () => isPdfRateLimited(request()),
  );
  assert.equal(limited, false);
  assert.deepEqual(calls, [KV_URL, MANUAL_URL]);
});

test("network failure does NOT switch databases (fails closed)", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(String(url));
    throw new TypeError("fetch failed");
  };
  await assert.rejects(
    withEnv(
      {
        KV_REST_API_URL: KV_URL, KV_REST_API_TOKEN: KV_TOKEN,
        UPSTASH_REDIS_REST_URL: MANUAL_URL, UPSTASH_REDIS_REST_TOKEN: MANUAL_TOKEN,
      },
      fetchImpl,
      () => isPdfRateLimited(request()),
    ),
    /fetch failed/,
  );
  // Only the first pair was attempted — counters are never split across DBs.
  assert.deepEqual(calls, [KV_URL]);
});

test("missing credentials fail closed", async () => {
  await assert.rejects(
    withEnv({}, countingFetch([]), () => isPdfRateLimited(request())),
    /not configured/,
  );
});

test("Redis 500 error fails closed without falling back", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(String(url));
    return new Response("boom", { status: 500 });
  };
  await assert.rejects(
    withEnv(
      {
        KV_REST_API_URL: KV_URL, KV_REST_API_TOKEN: KV_TOKEN,
        UPSTASH_REDIS_REST_URL: MANUAL_URL, UPSTASH_REDIS_REST_TOKEN: MANUAL_TOKEN,
      },
      fetchImpl,
      () => isPdfRateLimited(request()),
    ),
    /HTTP 500/,
  );
  assert.deepEqual(calls, [KV_URL]);
});

test("requests 1..12 allowed, 13th is rate limited", async () => {
  const counters = new Map();
  const fetchImpl = async (url, opts) => {
    const body = JSON.parse(opts.body);
    const key = `${url}:${body[3]}`;
    const next = (counters.get(key) ?? 0) + 1;
    counters.set(key, next);
    return okResponse(next);
  };
  await withEnv(
    { KV_REST_API_URL: KV_URL, KV_REST_API_TOKEN: KV_TOKEN },
    fetchImpl,
    async () => {
      const results = [];
      for (let i = 0; i < 13; i++) results.push(await isPdfRateLimited(request()));
      assert.deepEqual(results.slice(0, 12), Array(12).fill(false));
      assert.equal(results[12], true);
    },
  );
});
