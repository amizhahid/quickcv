/** True once the owner has created the Supabase project and set env vars.
 * Kept separate from lib/supabase so checking this does not pull
 * @supabase/supabase-js into every page bundle. */
export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
