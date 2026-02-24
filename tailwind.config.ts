import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './pages/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        foreground: '#F5F5F5',
        primary: {
          DEFAULT: '#22C55E',
          foreground: '#06250f'
        },
        secondary: {
          DEFAULT: '#18181B',
          foreground: '#F5F5F5'
        }
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(34, 197, 94, 0)' },
          '50%': { boxShadow: '0 0 30px rgba(34, 197, 94, 0.4)' }
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        glow: 'glow 3s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
