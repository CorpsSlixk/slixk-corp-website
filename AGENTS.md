# AGENTS.md: Slixk Corporation website

Rules for any AI coding assistant working in this repo. Team policy lives in
the org's [`AI_USAGE.md`](https://github.com/CorpsSlixk/.github/blob/main/AI_USAGE.md).
This file covers only this project.

## Project

- What it is: the corporate marketing site for Slixk Corporation (https://slixk.com),
  with a contact form that saves to Supabase.
- Stack: Astro 6 (server output, `@astrojs/vercel` adapter), Svelte 5 for
  interactive components, Tailwind CSS 3 through PostCSS, Supabase, zod for
  validation, Biome for lint and format. Deployed on Vercel.
- Package manager: **npm**. Don't switch it, and don't commit `bun.lock`,
  `yarn.lock` or `pnpm-lock.yaml`.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Typecheck: `npm run check` (runs `astro check`)
- Lint: `npm run lint` (Biome, `./src` only)
- Format: `npm run format`

There are no automated tests yet. Before saying a task is done, run
`npm run check`, `npm run lint` and `npm run build`, and report the results.

## Layout

- `src/pages/`: routes (`index`, `pricing`, `story`, `404`)
- `src/pages/api/contact.ts`: server endpoint for the contact form
- `src/components/`: `.astro` components. `home/` holds homepage sections,
  `ui/` holds small shared pieces, and `ContactForm.svelte` is the one
  interactive island
- `src/layouts/Layout.astro`: the shared page shell
- `src/lib/supabase.ts`: Supabase client (server-side)
- `src/lib/data/pricing.ts`: pricing content. Edit the data here, not in the page
- `src/lib/types.ts`: shared types
- `supabase/schema.sql`: database schema and RLS policies

## Conventions

- Use Astro components by default. Only use Svelte when something needs
  client-side interactivity.
- Validate request input with zod in API routes before it touches Supabase.
- Style with Tailwind classes. Shared styles go in `src/styles/global.css`.
- URLs have no trailing slash (`trailingSlash: 'never'`). Keep links in that form.
- Let Biome decide formatting. Don't hand-format or reformat files you aren't changing.
- Match the style of the surrounding code.

## Security (important for this repo)

- `SUPABASE_SERVICE_ROLE_KEY` bypasses RLS. Only use it in server code
  (`src/lib/supabase.ts` and `src/pages/api/`). Never import it into a
  `.svelte` file, a client `<script>`, or anything with a `PUBLIC_` prefix.
- RLS stays enabled on every table. Any change to `supabase/schema.sql` must
  be described in the PR, and the lead must review it.
- No third-party CDN scripts unless they have Subresource Integrity (SRI) hashes.
- This repo is **public**. Never commit `.env`, `.env.local`, keys, or real
  customer data. `.env.local.example` must only hold placeholders.

## Don't

- Don't edit `.env*` files apart from adding a placeholder to `.env.local.example`.
- Don't upgrade major versions (Astro, Svelte, Tailwind 3 → 4, Biome) unless the task asks for it.
- Don't add dependencies without saying so in your summary.
- Don't push, force-push, merge or deploy. A human does that.
- Don't change files unrelated to the task.

## Known gotchas

<!-- Add a line here each time an AI makes the same mistake twice. -->
-
