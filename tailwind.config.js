/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 96%)',
        text: 'hsl(210, 30%, 15%)',
        muted: 'hsl(210, 30%, 45%)',
        accent: 'hsl(180, 83%, 32%)',
        primary: 'hsl(222, 83%, 51%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          bg: 'hsl(220, 26%, 8%)',
          surface: 'hsl(220, 26%, 12%)',
          border: 'hsl(220, 26%, 18%)',
          text: 'hsl(220, 26%, 95%)',
          muted: 'hsl(220, 26%, 65%)',
        },
        purple: {
          400: '#a855f7',
          500: '#9333ea',
          600: '#7c3aed',
        },
        blue: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        }
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
        xl: '16px',
      },
      spacing: {
        lg: '16px',
        md: '8px',
        sm: '4px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(210,30%,15%,0.08)',
        modal: '0 16px 48px hsla(210,30%,15%,0.16)',
        glow: '0 0 20px rgba(168, 85, 247, 0.4)',
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.4)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}