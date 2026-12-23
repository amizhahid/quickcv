# QuickCV.cv

**Create CV → Share link → Download PDF.** Free, no signup needed.

Build a professional CV in your browser: fill the form, watch a live A4
preview, pick from 3 templates (Professional · Modern · Minimal) and 6 accent
colours, download a print-ready PDF, or copy a share link for LinkedIn,
WhatsApp and email.

See [PLAN.md](./PLAN.md) for the full project plan, roadmap (accounts +
short links via Supabase in Phase 3, freemium later) and deployment guide
for the `QuickCV.cv` domain on Vercel.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the landing page. Go to `/builder` to create a CV
(it starts with a sample you can edit or clear).

## How it works (MVP)

- `app/page.tsx` — landing page (hero, templates, FAQ)
- `app/builder/page.tsx` + `components/Builder.tsx` — form + live preview,
  autosaves to `localStorage`, completeness meter
- `components/CVPreview.tsx` — renders the CV in 3 templates; also used by
  the share page and landing hero
- `app/s/page.tsx` — public share viewer (`/s?d=…`), anyone with the link
  can view/download the CV
- `lib/cv.ts` — types, sample CV, share-link encode/decode, completeness score
- Download = print stylesheet (`app/globals.css`): choose “Save as PDF”,
  A4, margins “None”, enable “Background graphics”

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Run production build |
| `npm run lint` | ESLint |

## Roadmap

1. **MVP (done)** — builder, 3 templates, PDF download, encoded share links
2. **Launch** — GitHub push, deploy to Vercel, attach `QuickCV.cv` domain
3. **Accounts** — Supabase optional login, cloud save, short `/c/[slug]` links
4. **Growth** — more templates, AI assist, PT/EN toggle, blog/SEO pages
5. **Pro** — premium templates/features (freemium, only after traction)

Stack: Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · lucide-react
