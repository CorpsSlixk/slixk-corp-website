// ─── Supabase DB types ────────────────────────────────────────────
// Regenerate with: bunx supabase gen types typescript --project-id <ref>

export type Vertical = 'tech' | 'ai' | 'general'

export interface Database {
  public: {
    Tables: {
      contact_submissions: {
        Row: {
          id:         string
          name:       string
          email:      string
          message:    string
          vertical:   Vertical
          ip_address: string | null
          created_at: string
        }
        Insert: {
          id?:         string
          name:        string
          email:       string
          message:     string
          vertical?:   Vertical
          ip_address?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['contact_submissions']['Insert']>
      }
    }
    Views:     Record<string, never>
    Functions: Record<string, never>
    Enums:     { vertical: Vertical }
  }
}

// ─── Shared app types ─────────────────────────────────────────────
export type VerticalId = 'tech' | 'ai'

export interface PricingPlan {
  tier:        'starter' | 'pro' | 'enterprise'
  price:       string | null
  period?:     string
  description: string
  features:    string[]
  cta:         string
  featured?:   boolean
}

export interface ContactPayload {
  name:     string
  email:    string
  message:  string
  vertical: Vertical
}

export interface ApiResponse<T = void> {
  ok:     boolean
  data?:  T
  error?: string
}
