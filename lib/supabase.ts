import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True once the owner has created the Supabase project and set env vars. */
export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Browser Supabase client (anon key is safe to expose — Row Level Security
 * in supabase/schema.sql protects the data). Null when not configured,
 * so the site keeps working in guest-only mode.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!)
  : null;

/** Server-side Supabase client for API routes/RPCs (anon key + RLS/RPC enforcement). */
export function getServerSupabase(): SupabaseClient {
  if (!url || !anonKey) throw new Error("SUPABASE_NOT_CONFIGURED");
  return createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
}
