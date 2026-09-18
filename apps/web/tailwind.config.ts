import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/*/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5EAA2B',
          dark: '#4B8C20',
          deep: '#306C00',
          light: '#F2F9ED',
          tint: '#E1F2D7',
          container: '#5EAA2B',
          'on-container': '#163800'
        },
        surface: {
          DEFAULT: '#FAF8FF',
          canvas: '#F8FAF5',
          dim: '#D2D9F4',
          bright: '#FAF8FF',
          container: '#EAEDFF',
          'container-low': '#F2F3FF',
          'container-lowest': '#FFFFFF',
          'container-high': '#E2E7FF',
          'container-highest': '#DAE2FD'
        },
        secondary: {
          DEFAULT: '#54634E',
          container: '#E1F2D7',
          'on-container': '#596953',
          fixed: '#D7E8CD',
          'fixed-dim': '#BBCBB2'
        },
        accent: {
          citrus: '#F59E0B',
          'citrus-light': '#FEF3C7',
          berry: '#E11D48',
          'berry-light': '#FFE4E6'
        },
        ink: {
          DEFAULT: '#0F172A',
          surface: '#131B2E',
          muted: '#64748B',
          light: '#94A3B8'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'SF Pro Display', 'sans-serif']
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2rem',
        full: '9999px'
      },
      boxShadow: {
        'botanical-sm': '0 4px 16px rgba(94, 170, 43, 0.08)',
        'botanical-md': '0 8px 24px -4px rgba(94, 170, 43, 0.12)',
        'botanical-lg': '0 12px 32px -4px rgba(94, 170, 43, 0.22)',
        'botanical-glow': '0 12px 32px -4px rgba(48, 108, 0, 0.32)'
      }
    }
  },
  plugins: []
};

export default config;
