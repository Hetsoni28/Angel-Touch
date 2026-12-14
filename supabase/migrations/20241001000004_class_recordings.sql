-- =============================================================
-- Angel Touch – Private class recording links
-- Migration: 20241001000004_class_recordings.sql
-- Run after: 20241001000003_security_hardening.sql
--
-- Why: Sanity content is public on the free plan, so a video link saved
-- there can be read by anyone. The links live here instead. Nobody can
-- read this table from a browser, logged in or not: only the website's
-- server can, and it checks the customer's access first.
--
-- Links are added in the website: Admin → Recordings.
--
-- Safe to run more than once. It does not change any other table.
-- =============================================================

CREATE TABLE IF NOT EXISTS public.class_recordings (
  -- Sanity class document _id
  class_id    TEXT        PRIMARY KEY CHECK (char_length(class_id) BETWEEN 1 AND 128),

  -- The 11-character YouTube video id, not the whole link
  youtube_id  TEXT        NOT NULL CHECK (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),

  -- Which admin saved it last
  updated_by  UUID        REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.class_recordings IS
  'Private YouTube ids of class recordings. Server only (service role); never readable from a browser.';

ALTER TABLE public.class_recordings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_recordings FORCE ROW LEVEL SECURITY;

-- No access at all for browser roles
REVOKE ALL ON public.class_recordings FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.class_recordings TO service_role;

DROP POLICY IF EXISTS "class_recordings_service_role_all" ON public.class_recordings;
CREATE POLICY "class_recordings_service_role_all"
  ON public.class_recordings
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Let the website see the new table straight away
NOTIFY pgrst, 'reload schema';

-- Result to check: both columns should say false
SELECT
  has_table_privilege('anon', 'public.class_recordings', 'SELECT')          AS visitors_can_read,
  has_table_privilege('authenticated', 'public.class_recordings', 'SELECT') AS customers_can_read;
