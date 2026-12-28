# QuickCV.cv

**Create CV → Share link → Download PDF.** Free, no signup needed.

Build a professional CV in your browser: fill the form, watch a live A4
preview, pick from 6 templates (Professional · Modern · Minimal · Executive · Creative · Compact) and 10 accent
colours, download a print-ready PDF, or copy a share link for LinkedIn,
WhatsApp and email.

See [PLAN.md](./PLAN.md) for the project plan and deployment notes.
Cloud accounts, private/public CV links, ATS text matching, guides, job examples
and server-generated PDFs are implemented; configure Supabase environment
variables to enable cloud accounts.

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
- `components/CVPreview.tsx` — renders the CV in 6 templates; also used by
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

1. **MVP (done)** — builder, 6 templates, server PDF generation, encoded guest share links
2. **Launch** — Vercel deployment and `QuickCV.cv` domain
3. **Accounts** — Supabase login, cloud save, private/public short `/c/[slug]` links
4. **Growth** — ATS job-match estimate, job examples, guides, multilingual UI and SEO pages
5. **Pro** — premium templates/features (freemium, only after traction)

Stack: Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · lucide-react
