# Slixk Corporation — Website

> Corporate marketing site for Slixk Corporation, built with Astro 6, Svelte 5, Tailwind CSS 3, and Supabase. Deployed to Vercel.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Astro 6](https://astro.build) (SSR, Vercel adapter) |
| UI Components | [Svelte 5](https://svelte.dev) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) via PostCSS |
| Database | [Supabase](https://supabase.com) (PostgreSQL + RLS) |
| Deployment | [Vercel](https://vercel.com) |
| Linter / Formatter | [Biome](https://biomejs.dev) |
| Runtime | Node.js ≥ 20 + npm |

---

## Prerequisites

- **Node.js** ≥ 20 — [install](https://nodejs.org)
- A [Supabase](https://supabase.com) project with the schema applied (see [Database](#database))
- A [Vercel](https://vercel.com) project connected to this repo

---

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/your-org/slixk-website.git
cd slixk-website

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.local.example .env.local

# 4. Start the dev server
npm run dev
```

The dev server starts at `http://localhost:4321`.

> **Note:** If `NODE_ENV=production` is set in your system environment, npm will skip devDependencies.
> Run `npm install --include=dev` to force a full install, or unset the variable before installing.

---

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in each value. **Never commit `.env.local`** — it is git-ignored.

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Supabase project URL (`https://dmuknrbcxymnkxfdxpuy.supabase.co`) |
| `SUPABASE_ANON_KEY` | Public anon key — safe for server-side SSR use |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key — server only, bypasses RLS |
| `SITE_URL` | Canonical URL of the deployed site (`https://slixk.com`) |

In production, set these in **Vercel Dashboard → Project → Settings → Environment Variables**.

---

## Project Structure

```
slixk-website/
├── src/
│   ├── components/
│   │   ├── home/          # Page sections (Hero, About, Verticals, Contact)
│   │   │   └── ContactForm.svelte   # Interactive contact form (Svelte island)
│   │   ├── ui/            # Reusable primitives
│   │   ├── Nav.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro   # Base HTML shell
│   ├── lib/
│   │   ├── supabase.ts    # Supabase admin client (service role)
│   │   ├── types.ts       # Shared TypeScript types
│   │   └── data/
│   │       └── pricing.ts # Pricing plan definitions
│   ├── pages/
│   │   ├── api/
│   │   │   └── contact.ts # POST /api/contact — Zod validation → Supabase insert
│   │   ├── index.astro
│   │   ├── pricing.astro
│   │   ├── story.astro
│   │   └── 404.astro
│   └── styles/
│       └── global.css     # Tailwind directives + base styles
├── astro.config.mjs        # Astro 6 config — Vercel adapter + Svelte
├── postcss.config.cjs      # Tailwind via PostCSS (replaces @astrojs/tailwind)
├── tailwind.config.ts      # Tailwind config
├── vercel.json             # Security headers + cache rules
├── biome.json              # Linter / formatter config
└── tsconfig.json
```

---

## Available Scripts

```bash
npm run dev      # Start dev server (http://localhost:4321)
npm run build    # Production build → .vercel/output/
npm run preview  # Preview production build locally
npm run check    # Astro type-check
npm run lint     # Biome lint (./src)
npm run format   # Biome auto-format (./src)
```

---

## Database

Supabase project: **slixk-corporation** (`dmuknrbcxymnkxfdxpuy`, us-east-1)  
Dashboard: https://supabase.com/dashboard/project/dmuknrbcxymnkxfdxpuy

The `contact_submissions` table was created via the Supabase SQL editor. To recreate it on a new project:

```sql
create table public.contact_submissions (
  id          uuid        primary key default gen_random_uuid(),
  name        text        not null check (char_length(name) between 1 and 100),
  email       text        not null check (char_length(email) <= 254),
  message     text        not null check (char_length(message) between 10 and 2000),
  vertical    text        not null default 'general'
                check (vertical in ('tech', 'ai', 'general')),
  ip_address  text,
  created_at  timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

create policy "service_role_insert_only"
  on public.contact_submissions
  for insert
  to service_role
  with check (true);
```

### Tables

#### `contact_submissions`

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key, auto-generated |
| `name` | `text` | 1–100 characters |
| `email` | `text` | Max 254 characters |
| `message` | `text` | 10–2000 characters |
| `vertical` | `text` | `tech` \| `ai` \| `general` |
| `ip_address` | `text` | Nullable, recorded server-side |
| `created_at` | `timestamptz` | Auto-set to `now()` |

RLS is enabled. Only the service role key (server-side) can insert — no public access.

### Regenerating TypeScript types

```bash
npx supabase gen types typescript --project-id dmuknrbcxymnkxfdxpuy > src/lib/types.ts
```

---

## Deployment

This project deploys to **Vercel** via the `@astrojs/vercel` adapter (SSR, `output: 'server'`).

### First deploy (manual)

```bash
npm run build
npx vercel deploy --prebuilt
```

Or connect the GitHub repo in the Vercel dashboard for automatic deployments on push.

### CI/CD (recommended)

1. Vercel Dashboard → **Add New Project** → import your Git repo
2. Set build command to `npm run build` and output directory to `.vercel/output` (auto-detected)
3. Add all four environment variables under **Settings → Environment Variables**

Preview deployments are created automatically for every pull request.

### Security headers

Configured in `vercel.json` — X-Frame-Options, Content-Security-Policy, HSTS, Permissions-Policy, and cache headers for static assets.

---

## Tailwind CSS Setup

`@astrojs/tailwind` does not support Astro 6. Tailwind is wired in via PostCSS instead:

- `postcss.config.cjs` — loaded automatically by Astro's Vite layer
- `tailwind.config.ts` — standard Tailwind config
- `tailwindcss` and `autoprefixer` are in `dependencies` (not `devDependencies`) to ensure they install when `NODE_ENV=production` is set

---

## Contributing

1. Branch from `main`: `git checkout -b feat/your-feature`
2. Keep commits atomic — one logical change per commit
3. Run `npm run lint` and `npm run check` before opening a PR
4. PR descriptions should explain **why**, not just what changed

---

## License

Private — all rights reserved. © Slixk Corporation.
