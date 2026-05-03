/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FF',
          500: '#6366F1',
          600: '#4F46E5',
        },
        slate: {
          100: '#F1F5F9',
          200: '#E2E8F0',
          500: '#64748B',
          700: '#334155',
          900: '#0F172A',
        },
        emerald: {
          500: '#10B981',
        },
        amber: {
          500: '#F59E0B',
        },
        red: {
          500: '#EF4444',
        },
        cyan: {
          500: '#06B6D4',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', '"Inter"', 'ui-sans-serif', 'system-ui'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        black: '800',
      },
      fontSize: {
        xs: ['11px', { lineHeight: '135%' }],
        sm: ['12px', { lineHeight: '140%' }],
        base: ['15px', { lineHeight: '145%' }],
        lg: ['16px', { lineHeight: '145%' }],
        'card-title': ['20px', { lineHeight: '120%' }],
        'section-title': ['36px', { lineHeight: '110%' }],
        hero: ['64px', { lineHeight: '105%' }],
      },
      spacing: {
        '0.25': '4px',
        '0.5': '8px',
        4: '16px',
        6: '24px',
        12: '48px',
        20: '80px',
      },
    },
  },
  plugins: [],
}

