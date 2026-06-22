-- ─────────────────────────────────────────────────────────────────
-- Slixk Corporation — Supabase Schema
-- Run via: bunx supabase db push  OR  paste into SQL Editor
-- ─────────────────────────────────────────────────────────────────

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─── Contact Submissions ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_submissions (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT        NOT NULL CHECK (char_length(name)    BETWEEN 1 AND 100),
  email       TEXT        NOT NULL CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  message     TEXT        NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  vertical    TEXT        NOT NULL DEFAULT 'general'
                          CHECK (vertical IN ('tech', 'ai', 'general')),
  ip_address  INET,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_created
  ON contact_submissions (created_at DESC);

-- RLS — TERRY: always enabled, never disabled in production
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Public can INSERT (contact form submissions from the website)
CREATE POLICY "public_insert_contact"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated admins can SELECT
CREATE POLICY "admin_select_contact"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (auth.role() = 'authenticated');
