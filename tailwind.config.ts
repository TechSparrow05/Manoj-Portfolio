import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        universe: {
          bg: '#050816',
          navy: '#0a1026',
          card: 'rgba(13, 20, 48, 0.65)',
          cyan: '#22d3ee',
          violet: '#a855f7',
          glow: '#38bdf8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 24px rgba(34, 211, 238, 0.25), 0 0 48px rgba(168, 85, 247, 0.15)',
        glass: '0 8px 32px rgba(2, 6, 23, 0.6)',
      },
    },
  },
  plugins: [],
} satisfies Config;
