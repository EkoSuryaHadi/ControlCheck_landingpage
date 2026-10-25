import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: '#FAFBFD',
        ink: {
          DEFAULT: '#0B1120',
          title: '#080C17',
          body: '#334155',
          muted: '#64748B',
          faint: '#94A3B8',
        },
        panel: {
          DEFAULT: '#FFFFFF',
          glass: 'rgba(255, 255, 255, 0.72)',
          muted: '#F1F5F9',
        },
        line: {
          DEFAULT: 'rgba(226, 232, 240, 0.85)',
          strong: 'rgba(203, 213, 225, 0.9)',
          subtle: 'rgba(241, 245, 249, 0.8)',
        },
        brand: {
          indigo: '#4F46E5',
          cyan: '#06B6D4',
          teal: '#0D9488',
          blue: '#2563EB',
          emerald: '#10B981',
        },
        glow: '#06B6D4',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(15, 23, 42, 0.05)',
        'glass-hover': '0 20px 48px -4px rgba(15, 23, 42, 0.1), 0 8px 20px -2px rgba(79, 70, 229, 0.06)',
        subtle: '0 2px 10px rgba(15, 23, 42, 0.03)',
        pill: '0 4px 20px rgba(15, 23, 42, 0.04)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
