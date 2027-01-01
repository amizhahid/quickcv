import test from "node:test";
import assert from "node:assert/strict";
import { computeExpiresAt, createRevokeToken, hashRevokeToken, isAllowedExpiryDays, isValidGuestShareId } from "../lib/guest-share.ts";

test("isAllowedExpiryDays accepts 7/30/90/null/undefined and rejects others", () => {
  assert.equal(isAllowedExpiryDays(7), true);
  assert.equal(isAllowedExpiryDays(30), true);
  assert.equal(isAllowedExpiryDays(90), true);
  assert.equal(isAllowedExpiryDays(null), true);
  assert.equal(isAllowedExpiryDays(undefined), true);
  assert.equal(isAllowedExpiryDays(1), false);
  assert.equal(isAllowedExpiryDays(0), false);
  assert.equal(isAllowedExpiryDays("30"), false);
});

test("computeExpiresAt returns null for never and ISO date for days", () => {
  assert.equal(computeExpiresAt(null, 0), null);
  assert.equal(computeExpiresAt(7, Date.UTC(2026, 0, 1)), "2026-01-08T00:00:00.000Z");
  assert.equal(computeExpiresAt(30, Date.UTC(2026, 0, 1)), "2026-01-31T00:00:00.000Z");
});

test("createRevokeToken/hashRevokeToken produce stable hash and non-empty token", () => {
  const token = createRevokeToken();
  assert.equal(typeof token, "string");
  assert.ok(token.length >= 20);
  const h1 = hashRevokeToken(token);
  const h2 = hashRevokeToken(token);
  assert.equal(h1, h2);
  assert.match(h1, /^[a-f0-9]{64}$/);
  assert.notEqual(hashRevokeToken(token + "x"), h1);
});

test("isValidGuestShareId accepts uuid-like ids only", () => {
  assert.equal(isValidGuestShareId("123e4567-e89b-12d3-a456-426614174000"), true);
  assert.equal(isValidGuestShareId(""), false);
  assert.equal(isValidGuestShareId(null), false);
  assert.equal(isValidGuestShareId("not-a-uuid"), false);
  assert.equal(isValidGuestShareId("../etc/passwd"), false);
});
