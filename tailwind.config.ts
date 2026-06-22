import type { Config } from 'tailwindcss'

const config: Config = {
  // Only scan src/ — no Next.js app/ or components/ bleed
  content: ['./src/**/*.{astro,svelte,ts,js}'],

  theme: {
    extend: {
      // ─── Slixk Brand Colors ──────────────────────────────────────
      colors: {
        brand: {
          black:       '#0A0A0A',
          white:       '#FFFFFF',
          blue:        '#1575FF',
          orange:      '#FF5533',
          'off-white': '#F5F5F5',
        },
      },

      // ─── Typography ──────────────────────────────────────────────
      // Inter = brand pages  |  Geist = Slixk Tech SaaS interfaces
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        geist: ['"Geist Sans"', 'system-ui', 'sans-serif'],
      },

      letterSpacing: {
        wordmark: '0.14em',
        label:    '0.12em',
        wide:     '0.08em',
      },

      // ─── Brand Easing ────────────────────────────────────────────
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out':   'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      transitionDuration: {
        '160': '160ms',
        '700': '700ms',
      },

      spacing: {
        nav: 'var(--nav-h)',
      },

      // ─── Animations ──────────────────────────────────────────────
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1',  transform: 'scale(1)' },
          '50%':      { opacity: '0.4', transform: 'scale(0.75)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
