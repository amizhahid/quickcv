import test from "node:test";
import assert from "node:assert/strict";
import { checkAiRateLimit, getAiLimits } from "../lib/ai-rate-limit.ts";
import { generateAiText, isAiConfigured, sanitizeAiWriteRequest } from "../lib/ai-writer.ts";

const ENV_KEYS = [
  "KV_REST_API_URL", "KV_REST_API_TOKEN",
  "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN",
  "AI_API_KEY", "AI_BASE_URL", "AI_MODEL",
  "AI_IP_DAILY_LIMIT", "AI_GLOBAL_DAILY_LIMIT",
];

function request(ip = "203.0.113.7") {
  return new Request("http://localhost/api/ai/write", { method: "POST", headers: { "x-forwarded-for": ip } });
}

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

function upstashResponse(ipCount, globalCount) {
  return new Response(JSON.stringify({ result: [ipCount, globalCount] }), { status: 200, headers: { "Content-Type": "application/json" } });
}

test("sanitizeAiWriteRequest accepts valid modes and trims input", () => {
  const ok = sanitizeAiWriteRequest({ mode: "improve_summary", language: "bn", text: "  hello  ", title: " Dev " });
  assert.deepEqual(ok, { mode: "improve_summary", language: "bn", text: "hello", title: "Dev", role: "", company: "", experience: [], skills: [] });
  assert.equal(sanitizeAiWriteRequest({ mode: "improve_summary", language: "en" }), null);
  assert.equal(sanitizeAiWriteRequest({ mode: "write_summary", language: "en" }), null);
  assert.equal(sanitizeAiWriteRequest({ mode: "bad", language: "en", text: "x" }), null);
});

test("isAiConfigured reflects AI_API_KEY only", async () => {
  await withEnv({ AI_API_KEY: "secret" }, globalThis.fetch, async () => assert.equal(isAiConfigured(), true));
  await withEnv({}, globalThis.fetch, async () => assert.equal(isAiConfigured(), false));
});

test("generateAiText calls OpenAI-compatible endpoint and returns text (mocked)", async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    calls.push({ url: String(url), opts });
    return new Response(JSON.stringify({ choices: [{ message: { content: "Improved summary." } }] }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  const text = await withEnv(
    { AI_API_KEY: "test-key", AI_BASE_URL: "https://example.test/v1/", AI_MODEL: "test-model" },
    fetchImpl,
    () => generateAiText({ mode: "improve_summary", language: "en", text: "Old summary", title: "Designer" }),
  );
  assert.equal(text, "Improved summary.");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://example.test/v1/chat/completions");
  const body = JSON.parse(calls[0].opts.body);
  assert.equal(body.model, "test-model");
  assert.equal(body.messages[0].role, "system");
  assert.match(body.messages[0].content, /Never invent employers, dates, numbers/);
  assert.match(body.messages[0].content, /English only/);
  assert.match(body.messages[1].content, /Old summary/);
  assert.equal(calls[0].opts.headers.Authorization, "Bearer test-key");
});

test("generateAiText rejects when not configured (no key)", async () => {
  await assert.rejects(
    withEnv({}, globalThis.fetch, () => generateAiText({ mode: "improve_summary", language: "en", text: "x" })),
    /AI_NOT_CONFIGURED/,
  );
});

test("AI rate limit allows until IP daily limit then blocks", async () => {
  const counters = new Map();
  const fetchImpl = async (url, opts) => {
    const body = JSON.parse(opts.body);
    const ipKey = body[2];
    const gKey = body[3];
    const ip = (counters.get(ipKey) ?? 0) + 1;
    const g = (counters.get(gKey) ?? 0) + 1;
    counters.set(ipKey, ip);
    counters.set(gKey, g);
    return upstashResponse(ip, g);
  };
  await withEnv(
    { KV_REST_API_URL: "https://kv.example.upstash.io", KV_REST_API_TOKEN: "tok", AI_IP_DAILY_LIMIT: "2", AI_GLOBAL_DAILY_LIMIT: "100" },
    fetchImpl,
    async () => {
      assert.deepEqual(await checkAiRateLimit(request()), { limited: false });
      assert.deepEqual(await checkAiRateLimit(request()), { limited: false });
      assert.deepEqual(await checkAiRateLimit(request()), { limited: true, reason: "ip" });
    },
  );
});

test("AI rate limit blocks on global daily cap", async () => {
  const fetchImpl = async () => upstashResponse(1, 201);
  await withEnv(
    { KV_REST_API_URL: "https://kv.example.upstash.io", KV_REST_API_TOKEN: "tok", AI_IP_DAILY_LIMIT: "10", AI_GLOBAL_DAILY_LIMIT: "200" },
    fetchImpl,
    async () => {
      assert.deepEqual(await checkAiRateLimit(request()), { limited: true, reason: "global" });
    },
  );
});

test("AI rate limit fails closed when Upstash missing", async () => {
  await assert.rejects(
    withEnv({}, globalThis.fetch, () => checkAiRateLimit(request())),
    /not configured/,
  );
});

test("getAiLimits reads env overrides", async () => {
  await withEnv({ AI_IP_DAILY_LIMIT: "7", AI_GLOBAL_DAILY_LIMIT: "77" }, globalThis.fetch, async () => {
    assert.deepEqual(getAiLimits(), { ipLimit: 7, globalLimit: 77 });
  });
});

test("generateAiText rotates to next model on 429 then succeeds", async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    const body = JSON.parse(opts.body);
    calls.push(body.model);
    if (body.model === "openai/gpt-oss-120b") {
      return new Response(JSON.stringify({ error: { message: "rate limited" } }), { status: 429, headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ choices: [{ message: { content: "Rotated summary." } }] }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  const text = await withEnv(
    { AI_API_KEY: "test-key" },
    fetchImpl,
    () => generateAiText({ mode: "improve_summary", language: "en", text: "Old summary" }),
  );
  assert.equal(text, "Rotated summary.");
  assert.deepEqual(calls, ["openai/gpt-oss-120b", "qwen/qwen3.8-27b"]);
});

test("generateAiText uses explicit AI_MODEL without rotation", async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    const body = JSON.parse(opts.body);
    calls.push(body.model);
    return new Response(JSON.stringify({ error: { message: "rate limited" } }), { status: 429, headers: { "Content-Type": "application/json" } });
  };
  await assert.rejects(
    withEnv(
      { AI_API_KEY: "test-key", AI_MODEL: "my-model" },
      fetchImpl,
      () => generateAiText({ mode: "improve_summary", language: "en", text: "Old summary" }),
    ),
    (err) => err.status === 429,
  );
  assert.deepEqual(calls, ["my-model"]);
});
