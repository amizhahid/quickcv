QuickCV.cv — free CV maker with live preview, PDF download and share links. https://quickcv.cv

# QuickCV.cv

**Create CV → Share link → Download PDF.** Free, no signup needed.

Build a professional CV in your browser: fill the form, watch a live A4
preview, pick from 6 templates (Professional · Modern · Minimal · Executive ·
Creative · Compact) and 10 accent colours, download a print-ready PDF, or
copy a share link for LinkedIn, WhatsApp and email.

Cloud accounts, private/public CV links, ATS text matching, guides, job
examples and server-generated PDFs are implemented. Configure Supabase
environment variables to enable cloud accounts.

## Quick start

```bash
npm ci
npm run dev
```

Open http://localhost:3000 — the landing page. Go to `/builder` to create a CV.

## Production environment

Configure the following environment variables in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for cloud accounts.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for the shared PDF rate limiter.

The PDF endpoint fails closed with HTTP 503 if the Upstash credentials are
missing or the shared limiter is unavailable. This prevents expensive PDF
generation from running without global rate limiting. Use the Upstash HTTPS
REST endpoint and Standard token; never add either value to client-side code.

After setting the variables, redeploy and test PDF generation. The limiter
allows 12 PDF requests per client IP per 60-second window. It uses an atomic
Redis Lua script and stores only a keyed HMAC of the client IP.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Security deployment checklist

1. Apply `supabase/migration-privacy-default.sql` in the Supabase SQL Editor.
2. Add the Upstash REST URL and Standard token to Vercel Production and Preview.
3. Redeploy Preview and verify PDF download, private CV creation and sharing.
4. Confirm existing CV visibility values have not changed.
5. Promote only after the browser smoke tests pass.
