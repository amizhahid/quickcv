"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase-config";

/** Site-wide announcement banner, controlled from /admin (site_settings).
 * Supabase is lazy-loaded so it stays out of the initial bundle; renders
 * nothing until settings load, when disabled, or after dismissal. */
export default function AnnouncementBanner() {
  const [banner, setBanner] = useState<{ text: string; url: string } | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let mounted = true;
    import("@/lib/admin")
      .then(({ getSiteSettings }) => getSiteSettings())
      .then((s) => {
        if (!mounted || !s.banner_enabled || !s.banner_text.trim()) return;
        try {
          if (localStorage.getItem("quickcv:banner-dismissed") === s.banner_text) return;
        } catch {
          /* storage unavailable */
        }
        setBanner({ text: s.banner_text, url: s.banner_url });
      })
      .catch(() => {
        /* settings table not migrated yet — no banner */
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!banner) return null;

  const inner = <span className="font-medium">{banner.text}</span>;
  return (
    <div className="relative bg-indigo-600 px-10 py-2 text-center text-sm text-white">
      {banner.url ? (
        <a href={banner.url} className="underline-offset-2 hover:underline">
          {inner}
        </a>
      ) : (
        inner
      )}
      <button
        aria-label="Dismiss announcement"
        onClick={() => {
          try {
            localStorage.setItem("quickcv:banner-dismissed", banner.text);
          } catch {
            /* storage unavailable */
          }
          setBanner(null);
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 hover:bg-white/20"
      >
        <X size={15} />
      </button>
    </div>
  );
}
