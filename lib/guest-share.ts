import { createHash, randomBytes } from "node:crypto";

export const ALLOWED_EXPIRY_DAYS = [7, 30, 90] as const;
export type ExpiryDays = (typeof ALLOWED_EXPIRY_DAYS)[number] | null;

export function isAllowedExpiryDays(value: unknown): value is ExpiryDays {
  return value === null || value === undefined || (typeof value === "number" && ALLOWED_EXPIRY_DAYS.includes(value as (typeof ALLOWED_EXPIRY_DAYS)[number]));
}

export function computeExpiresAt(days: ExpiryDays, now = Date.now()): string | null {
  if (days == null) return null;
  return new Date(now + Number(days) * 24 * 60 * 60 * 1000).toISOString();
}

export function createRevokeToken(): string {
  return randomBytes(24).toString("base64url");
}

export function hashRevokeToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function isValidGuestShareId(id: unknown): id is string {
  return typeof id === "string" && /^[0-9a-f-]{20,36}$/i.test(id.trim());
}
