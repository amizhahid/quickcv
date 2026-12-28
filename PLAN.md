# QuickCV.cv — Project Plan & Roadmap

> **Create CV → Share link → Download PDF.** No signup needed to start.
> Free to launch, freemium later. Professional + modern, ATS-friendly templates.

## 1. Vision

QuickCV.cv helps job seekers build a polished CV in minutes, share it with a
single link (e.g. for LinkedIn, WhatsApp, email applications), and download a
clean PDF. Positioning: *"Your CV, ready before your coffee cools."*

Target users: fresh graduates, professionals switching jobs, freelancers,
and anyone applying fast — starting Cabo Verde (` .cv` = Cabo Verde), then
global English/Portuguese audiences.

## 2. Stack decision (locked)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16 (App Router) + TypeScript** | SEO landing pages, shareable CV routes, one codebase |
| UI | **React 19 + Tailwind CSS 4** | Fast styling, live preview |
| Icons | lucide-react | Clean icons |
| Hosting | **Vercel (free)** | Deploy in minutes, custom domain QuickCV.cv |
| Database/Auth (Phase 3) | **Supabase (free tier)** | Postgres + optional accounts, no server to run |
| PDF | **Generated file** via `@react-pdf/renderer` (`POST /api/pdf`) | Exact A4, vector text, clickable links, named file — no browser print-dialog settings; print stylesheet kept only as fallback |

Cost at launch: **$0** (domain already owned). Upgrade only if traffic grows.

## 3. MVP scope (Phase 1 — what we are building now)

- [x] Landing page: hero, how-it-works, templates, features, FAQ, CTA
- [x] Builder (`/builder`): personal info, summary, experience, education,
      skills, projects, languages — add/remove entries, live preview
- [x] 3 templates: **Professional**, **Modern** (sidebar), **Minimal**
- [x] Accent colours (6 presets)
- [x] Autosave to browser (`localStorage`) — no account needed
- [x] Load sample CV / clear draft
- [x] Completeness meter (nudges users to finish their CV)
- [x] **Download PDF** — generated A4 file (`/api/pdf`): one page for a typical
      CV, page 2 only when content genuinely doesn't fit; print stylesheet fallback
- [x] **Share link** (`/s?d=…` encoded CV data — MVP; short links in Phase 3)
- [x] Share viewer page (`/s`) with download + "Create your own"

Explicitly **out** of MVP: accounts, database, payments, AI writing, photo
upload, multi-page CVs. These are Phases 3–5 so we launch fast and learn.

## 4. Architecture

```
app/
  layout.tsx        Root layout, SEO metadata for QuickCV.cv
  page.tsx          Landing page (/)
  builder/page.tsx  Builder route -> components/Builder.tsx
  s/page.tsx        Public share viewer (/s?d=BASE64URL_CV_JSON)
components/
  Builder.tsx       Form + live preview + share/download (client)
  CVPreview.tsx     Renders CVData in 3 templates (used by builder, share, landing)
lib/
  cv.ts             Types, sample CV, accents, encode/decode share payload
```

Data flow: form state (`CVData`) → live `CVPreview` → `window.print()` for
PDF; `encodeCV()` → URL → `decodeCV()` on the share page. No server needed
for MVP. Phase 3 replaces the encoded URL with a Supabase row + short slug
(`/c/ana-silva`) and optional login to manage multiple CVs.

### Phase 3 database sketch (Supabase Postgres)

```sql
create table cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,     -- null for guest CVs
  slug text unique not null,              -- /c/ana-silva
  title text not null,
  template text not null default 'professional',
  accent text not null default '#1e3a5f',
  data jsonb not null,                    -- the CVData object
  is_public boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
-- Row Level Security: public read when is_public, owner-only write.
```

## 5. Roadmap

### Phase 0 — Setup ✅ (today)
- [x] Scaffold Next.js + TypeScript + Tailwind in `~/quickcv`
- [x] This plan, Git repo initialised

### Phase 1 — MVP ✅ (today)
See scope above. Verify: `npm run build` passes, builder works end-to-end.

### Phase 2 — Polish & launch (next)
- [ ] Run locally, fill in your real CV, test download/share on phone + desktop
- [x] Create GitHub repo, push code — **github.com/amizhahid/quickcv** (private)
- [x] Deploy to Vercel (CLI, project `quickcv`) → **https://quickcv-green.vercel.app** (verified live, home + builder 200)
- [x] Attach domains `quickcv.cv` + `www.quickcv.cv` to the Vercel project
- [x] **DNS at registrar (hola.cv panel):** added `A @ → 216.198.79.1`,
      `A @ → 64.29.17.1`, `www` CNAME (hola AI pointed it at the apex
      `quickcv.cv`, which resolves to the same Vercel IPs and Vercel accepts).
      Nameservers unchanged (`ns1/ns2.hola.cv`).
- [x] SSL issued manually (`vercel certs issue quickcv.cv` + `www.quickcv.cv`
      — auto-issue didn't fire), propagated to all edge IPs.
      **Verified live 2026-12-23: https://quickcv.cv + /builder + www all 200.**
- [ ] Optional: connect GitHub in Vercel (Login Connection was missing — add via
      Vercel account settings) so every `git push` auto-deploys
- [ ] Add OG image + favicon/logo, basic analytics (Vercel Analytics free)

### Phase 2.5 — Polish ✅
- [x] Logo + favicon (`components/Logo.tsx`, `app/icon.svg` — doc + check badge)
- [x] Social-share images (`app/opengraph-image.tsx`, `app/twitter-image.tsx`, 1200×630)
- [x] `www.quickcv.cv` → apex 308 redirect (`proxy.ts`, Host-header based)
- [x] Mobile QA: home / builder / share screenshots at 390px (all usable)
- [x] Redeployed to production, verified live

### Phase 3 — Accounts + short share links
Code complete & deployed in guest-ready mode; activates when env vars are set:
- [x] Supabase client layer (`lib/supabase.ts`, `lib/cloud-cvs.ts`) — null-safe when unconfigured
- [x] Schema + RLS ready to paste: `supabase/schema.sql` (public read / owner-only write)
- [x] Auth pages: `/login` (email+password, Google-ready), header Sign in / Dashboard / Sign out
- [x] Builder cloud save: slug input, insert-or-update own CV, copy short link (`/builder?load=<slug>` reopens it)
- [x] Dashboard `/dashboard`: list, view, copy link, edit, delete my CVs
- [x] Public viewer `/c/[slug]` (server wrapper + client fetch, print/PDF works)
- [x] Supabase project created by owner; `supabase/schema.sql` ran successfully
      ("Success. No rows returned"); REST check `GET /rest/v1/cvs` → 200 `[]`
- [x] `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` set in Vercel
      (Production + Preview, Config type), production redeployed — login form verified live
- [ ] End-to-end test with a real account: signup (confirm email if prompted) →
      builder Save to cloud → open `/c/<slug>` incognito → dashboard edit/delete
- [ ] Optional: enable Google provider (needs Google OAuth client id/secret in Supabase)
- [ ] Later: view counts, private/draft toggle UI

### Phase 4 — Growth features
- [x] More templates + styles: Executive, Creative, Compact (6 total), 10 accent
      colours; landing showcase updated
- [x] Photo upload (`CVData.photo`): client-side square-crop/resize to 640px JPEG,
      shown in preview + embedded in the generated PDF in all templates;
      guest share links strip the photo (cloud short links keep it)
- [ ] AI assist: summary + bullet-point generator (paid API later)
- [x] One-click generated PDF (server-side `@react-pdf/renderer` via `/api/pdf`,
      `lib/pdf/CVDocument.tsx`): exact A4, selectable text, clickable links,
      embedded photo, metadata + `Name-CV.pdf` filename;
      verified 1-page normal / 2-page long CVs in every template
- [x] QR code on share pages (`components/QrCard.tsx`, react-qr-code): shown on
      public short links, guest share pages (short URLs only) and in the
      Builder after a cloud save — "Scan to open on your phone"
- [x] View counts: `views` column + atomic `increment_cv_views` RPC
      (`supabase/migration-views.sql` — owner runs it once); public page counts
      once per browser session; Dashboard shows 👁 views per CV.
      Code degrades gracefully until the migration is applied
- [x] SEO template pages: `/templates` index + `/templates/<id>` detail pages
      (static, metadata + FAQ/breadcrumb JSON‑LD, live sample preview, colour
      shortcuts, cross‑links) and `/sitemap.xml`; home nav links to them
- [x] Mobile‑friendly pass: hero preview now visible on phones, header no
      overflow at 320px (CTA hidden <sm), 16px form inputs (no iOS zoom),
      small‑screen CV preview scaling (Builder/share/public/template pages),
      Dashboard actions as 2‑col grid with 40px targets, anchor scroll‑margin
- [x] Job‑specific example pages: `/examples` + `/examples/<job>` (14 jobs:
      marketing, teacher, developer, administrator, designer, sales, nurse,
      accountant, engineer, customer‑service, student, receptionist, manager,
      driver) with tailored sample CVs, live previews, FAQ/breadcrumb JSON‑LD,
      sitemap entries, and Builder deep‑link `/builder?example=<job>`
- [x] Photo crop drag: upload → draggable square cropper (pointer/touch,
      clamped) → stored 640px square JPEG for preview/PDF/cloud
- [x] Analytics: Vercel Analytics (`@vercel/analytics` in root layout)
- [x] Public/private CV toggle: Builder checkbox on save (is_public), Dashboard
      Public/Private badge + Make private/public button, private CVs only
      visible to the owner (RLS already enforces); Duplicate CV button on
      Dashboard (unique `-copy` slug)
- [x] Guides: `/guides` + `/guides/<slug>` (cv-summary, ats-keywords,
      one-page-cv) with examples, FAQ/Article JSON‑LD, sitemap entries; home
      links to them; Guides nav
- [x] Tips/SEO blog pages (more guides, PT+EN), more job examples
- [x] More English content: 4 guides (cover-letter, cv-mistakes,
      career-change-cv, no-experience-cv — 7 total) and 6 job examples
      (chef, electrician, cashier, security-guard, hairdresser,
      project-manager — 20 total); stats/pricing copy updated to 20
- [x] Benchmark vs quickcv.org improvements: **ATS Match** in Builder (paste job
      description → keyword/section scores + fixes, `lib/ats.ts`), standalone
      `/ats` checker page (in‑browser, nothing stored), **Resume Score card**
      with checklist in Builder preview, shared `SiteHeader` (Templates ·
      Examples · Guides · ATS) on all marketing pages, Privacy/Terms/Contact
      pages + footer links, honest stats strip on home, real CV previews in
      home template cards (no more mock bars), named colour presets on
      `/templates` + `?accent=` builder deep links
- [x] Builder **job presets** ("Start from a job" picker over the 14 examples,
      with overwrite confirm) + **autosave indicator** (Saved HH:MM in header)
- [x] Dashboard **rename + slug edit** (`updateCVMetadata`, inline edit form,
      uniqueness check before save)
- [x] **Pricing page** `/pricing`: Free forever vs Pro (coming soon, planned
      from €6/mo) with email waitlist (mailto — no DB table yet); Pricing in
      shared header + sitemap
- [x] i18n: EN / PT / ES / FR switcher (header + builder) — translates the main
      UI (nav, builder, share/public download), CV section headings
      (Profile/Experience/…) in preview + PDF, **and the full landing page**
      (hero/steps/templates/features/FAQ/CTA via `LANDING_STRINGS`);
      CV `language` saved with the CV; browser language auto-detected
- [ ] Google sign-in: `/login` button + OAuth wiring done. **Owner setup:**
      (1) Google Cloud Console → create OAuth 2.0 Web client with redirect URI
      `https://srkajatpalsjjmqnbxyh.supabase.co/auth/v1/callback`;
      (2) Supabase → Authentication → Providers → Google → enable + paste
      client ID/secret; (3) confirm redirect `https://quickcv.cv/dashboard`
- [x] Auth header: signed-in users see Dashboard + avatar + **Log out**
      (never "Sign in"); guests see Sign in. Footer now uses the same
      auth-aware nav; /login no longer flashes the form to signed-in users
- [x] Most-used CV languages: quick-add chips + datalist suggestions
      (Portuguese, English, French, Spanish, German, Italian, Dutch, Arabic,
      Russian, Mandarin, Japanese, Hindi)

### Phase 5 — Monetisation (only after traction)
- [ ] **QuickCV Pro** (e.g. $4–6/mo or one-off): premium templates, no-footer
      PDF, custom slug, multiple saved CVs, AI credits
- [ ] Payments via Stripe (international) — evaluate local options for CV market

## 6. How we work together (your guide)

1. **You run it:** `npm run dev` → open http://localhost:3000
2. **You review:** tell me what to change ("make hero darker", "add photo field")
3. **I build** the next phase, verify with `npm run build`, explain what changed
4. **We ship:** you create GitHub/Vercel accounts once (5 min), I give exact clicks/DNS

Learn-as-you-go concepts per phase: components/state (P1), Git/deploy/DNS
(P2), databases/auth (P3), APIs/AI (P4), payments (P5). Ask me to explain any
file line-by-line.

## 7. Risks & mitigations

- Long share URLs (MVP encoding) → ugly but functional; Phase 3 short slugs.
- Browser print-PDF differed per device (scaling/backgrounds/blank page 2) →
  solved by generating the PDF server-side; print CSS is only a fallback.
- SEO takes time → ship landing + template pages early, blog in Phase 4.
- Scope creep → MVP list above is frozen; new ideas go to Phase 4 backlog.

## 8. Immediate next actions for you

1. `cd ~/quickcv && npm run dev` and try the builder (Phase 1).
2. Create a free GitHub account/repo → we push code in Phase 2.
3. Create a free Vercel account with that GitHub → deploy + domain steps above.
