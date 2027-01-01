# Circular weekly update (cron note)
Every week (suggested: Sunday 09:00 Asia/Dhaka) Muse checks official sources
(BPSC, Bangladesh Bank, DPE, Teletalk portals) for new BCS/bank/govt/teacher
circulars, verifies deadline/vacancy/apply link on the official circular, then
adds/updates rows via /admin (admin: zhahid.zuman@gmail.com only) and removes
expired ones. Never copy from unofficial job sites without official verification.
Job-alert subscribers are in Supabase table `job_alerts`
(migration: supabase/migration-job-alerts.sql) — email sending not wired yet.
