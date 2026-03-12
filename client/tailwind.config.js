/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d5ff',
          300: '#a3b8ff',
          400: '#7b92ff',
          500: '#5b6ef5',
          600: '#4a52e8',
          700: '#3d42d0',
          800: '#3237a8',
          900: '#2d3285',
        },
        accent: {
          pink:    '#e040fb',
          cyan:    '#00e5ff',
          purple:  '#7c3aed',
          blue:    '#2563eb',
        },
        dark: {
          900: '#040a1a',
          800: '#060d21',
          700: '#0a1229',
          600: '#0f1a35',
          500: '#162040',
          400: '#1e2d54',
        },
      },
      backgroundImage: {
        'hero-gradient':    'linear-gradient(135deg, #040a1a 0%, #0a1229 40%, #0f1a35 100%)',
        'card-gradient':    'linear-gradient(135deg, rgba(91,110,245,0.1), rgba(224,64,251,0.05))',
        'btn-gradient':     'linear-gradient(90deg, #5b6ef5, #e040fb)',
        'text-gradient':    'linear-gradient(90deg, #5b6ef5, #e040fb)',
        'cyan-gradient':    'linear-gradient(90deg, #00e5ff, #5b6ef5)',
        'section-gradient': 'linear-gradient(180deg, #040a1a 0%, #060d21 100%)',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'pulse-slow':  'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow':        'glow 2s ease-in-out infinite alternate',
        'slide-up':    'slideUp 0.6s ease-out',
        'fade-in':     'fadeIn 0.8s ease-out',
        'spin-slow':   'spin 8s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px rgba(91,110,245,0.3)' },
          to:   { boxShadow: '0 0 40px rgba(224,64,251,0.5)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
      boxShadow: {
        'glow-primary': '0 0 30px rgba(91,110,245,0.4)',
        'glow-pink':    '0 0 30px rgba(224,64,251,0.4)',
        'glow-cyan':    '0 0 30px rgba(0,229,255,0.4)',
        'card':         '0 8px 32px rgba(0,0,0,0.4)',
        'card-hover':   '0 16px 48px rgba(91,110,245,0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
