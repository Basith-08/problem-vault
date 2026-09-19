-- Keep the Supabase project active with a minimal database query.
-- Supabase Postgres uses UTC by default: 23:59 Asia/Jakarta = 16:59 UTC.
-- This is a best-effort activity signal; a paid Supabase plan is the only
-- platform-level guarantee against inactivity pausing.
create extension if not exists pg_cron;

select cron.schedule(
  'problemvault-daily-keepalive',
  '59 16 * * *',
  $$select 1;

$$ );