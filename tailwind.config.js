/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom futuristic color palette
        'cyber': {
          50: '#f0fdff',
          100: '#ccf7fe',
          200: '#99effd',
          300: '#5ce1fa',
          400: '#22c8ef',
          500: '#06a9d5',
          600: '#0887b3',
          700: '#0d6c91',
          800: '#145776',
          900: '#154863',
          950: '#082e44',
        },
        'neon': {
          50: '#f0ffe4',
          100: '#dcffc4',
          200: '#bbff90',
          300: '#8eff50',
          400: '#5eff00',
          500: '#3fe600',
          600: '#2bb800',
          700: '#228b04',
          800: '#1d6d0a',
          900: '#1a5c0d',
          950: '#083401',
        },
        'void': {
          50: '#f5f6fa',
          100: '#eaedf4',
          200: '#d0d7e6',
          300: '#a7b5d0',
          400: '#788eb6',
          500: '#58709d',
          600: '#455883',
          700: '#38476b',
          800: '#313d5a',
          900: '#2c354c',
          950: '#0a0e1a',
        },
      },
      fontFamily: {
        'display': ['Space Grotesk', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.3s ease-in',
      },
      keyframes: {
        glow: {
          'from': { boxShadow: '0 0 20px rgba(94, 225, 250, 0.5)' },
          'to': { boxShadow: '0 0 30px rgba(94, 225, 250, 0.8), 0 0 60px rgba(94, 225, 250, 0.4)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
