/**
 * POST /api/contact
 *
 * Validates, rate-limit-trusts Cloudflare, and inserts a contact submission.
 * Never exposes Supabase service role key — server-only via Astro SSR.
 *
 * Rate limiting: enforce at the Cloudflare layer (WAF rules on /api/*).
 * Zod validates shape; DB constraints are the final backstop.
 */
import type { APIRoute } from 'astro'
import { z }             from 'zod'
import { createAdminClient } from '@/lib/supabase'

const schema = z.object({
  name:     z.string().min(1, 'Name is required').max(100),
  email:    z.string().email('Invalid email').max(254),
  message:  z.string().min(10, 'Message must be at least 10 characters').max(2000),
  vertical: z.enum(['tech', 'ai', 'general']),
})

export const POST: APIRoute = async ({ request, clientAddress }) => {
  // Only accept JSON
  const contentType = request.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    return Response.json(
      { success: false, error: 'Content-Type must be application/json.' },
      { status: 415 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { success: false, error: 'Invalid JSON body.' },
      { status: 400 },
    )
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? 'Invalid input.'
    return Response.json(
      { success: false, error: firstError },
      { status: 400 },
    )
  }

  const { name, email, message, vertical } = parsed.data

  try {
    const supabase = createAdminClient()
    const { error } = await supabase
      .from('contact_submissions')
      .insert({
        name,
        email,
        message,
        vertical,
        ip_address: clientAddress ?? null,
      })

    if (error) {
      // DB constraint violation (malformed email, message too short, etc.)
      console.error('[contact] Supabase insert error:', error.message)
      return Response.json(
        { success: false, error: 'Something went wrong. Please try again.' },
        { status: 500 },
      )
    }

    return Response.json({ success: true }, { status: 201 })
  } catch (err) {
    console.error('[contact] Unexpected error:', err)
    return Response.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 },
    )
  }
}

// Reject all other HTTP methods cleanly
export const GET:    APIRoute = () => new Response(null, { status: 405, headers: { Allow: 'POST' } })
export const PUT:    APIRoute = () => new Response(null, { status: 405, headers: { Allow: 'POST' } })
export const DELETE: APIRoute = () => new Response(null, { status: 405, headers: { Allow: 'POST' } })
