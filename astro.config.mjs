// @ts-check
import { defineConfig } from 'astro/config'
import svelte          from '@astrojs/svelte'
import vercel          from '@astrojs/vercel'

export default defineConfig({
  // Canonical site URL — used by og:image and canonical link generation
  site: 'https://slixk.com',

  // Server-rendered output — required for the /api/contact endpoint.
  output: 'server',
  adapter: vercel(),

  integrations: [
    svelte(),
  ],

  // Security: no trailing slashes, canonical URLs
  trailingSlash: 'never',

  // Vite config — no CDN scripts without SRI (per tech stack rules)
  vite: {
    build: {
      // Keep chunks small — nothing to inject at runtime
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  },
})
