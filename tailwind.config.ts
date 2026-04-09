import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,ts,tsx}',
    './components/**/*.{vue,ts}',
    './pages/**/*.vue',
  ],
  theme: {
    extend: {
      colors: {
        urgence: {
          red: '#DC2626',
          'red-dark': '#B91C1C',
          'red-light': '#FEE2E2',
          yellow: '#FBBF24',
          'yellow-dark': '#F59E0B',
          black: '#0F0F0F',
          dark: '#1A1A1A',
          gray: '#2A2A2A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
