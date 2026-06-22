/**
 * Supabase server-side client — Slixk Corporation
 *
 * SERVER ONLY. This module runs exclusively in Astro SSR context
 * (API endpoints, server-rendered pages).
 *
 * TERRY hard limits enforced here:
 * - No secrets exposed to the browser
 * - Parameterized queries via supabase-js (no raw SQL interpolation)
 * - Service role key only used in createAdminClient()
 *
 * The frontend never calls Supabase directly — all requests go
 * through src/pages/api/* endpoints.
 */
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/types'

function requireEnv(key: string): string {
  const val = import.meta.env[key]
  if (!val) throw new Error(`Missing required env var: ${key}`)
  return val
}

/**
 * Anon client — respects RLS policies.
 * Use for public reads and authenticated user operations.
 */
export function createAnonClient() {
  return createClient<Database>(
    requireEnv('SUPABASE_URL'),
    requireEnv('SUPABASE_ANON_KEY'),
  )
}

/**
 * Admin client — bypasses RLS.
 * TERRY: Use ONLY for server-side writes where RLS would block
 * legitimate operations (e.g. inserting contact submissions from anon users).
 * NEVER export or call this from client-side code.
 */
export function createAdminClient() {
  return createClient<Database>(
    requireEnv('SUPABASE_URL'),
    requireEnv('SUPABASE_SERVICE_ROLE_KEY'),
    { auth: { autoRefreshToken: false, persistSession: false } },
  )
}
