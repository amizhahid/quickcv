"use client";

import { useEffect, useState } from "react";
import { isSupabaseConfigured } from "@/lib/supabase-config";

export interface UserInfo {
  id: string;
  email: string;
}

/** Current signed-in user (null when guest / Supabase not configured).
 * The Supabase client is lazy-loaded so @supabase/supabase-js stays out of
 * the initial bundle on content pages (header/footer render everywhere). */
export function useUser(): { user: UserInfo | null; loading: boolean } {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let mounted = true;
    let unsubscribe: (() => void) | undefined;
    import("@/lib/supabase").then(({ supabase }) => {
      if (!mounted || !supabase) return;
      supabase.auth.getSession().then(({ data }) => {
        if (!mounted) return;
        const u = data.session?.user;
        setUser(u ? { id: u.id, email: u.email ?? "" } : null);
        setLoading(false);
      });
      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        const u = session?.user;
        setUser(u ? { id: u.id, email: u.email ?? "" } : null);
        setLoading(false);
      });
      unsubscribe = () => listener.subscription.unsubscribe();
    });
    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  return { user, loading };
}

export async function signOut(): Promise<void> {
  const { supabase } = await import("@/lib/supabase");
  if (supabase) await supabase.auth.signOut();
}
