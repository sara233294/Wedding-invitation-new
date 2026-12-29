/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Ivory & Gold palette
        'ivory': {
          50: '#FFFAF5',
          100: '#F8F6F1',
          200: '#F0EAE0',
          300: '#E8DFD0',
          400: '#E0D3C0',
          500: '#D8C8B0',
        },
        'gold': {
          300: '#E8D7B8',
          400: '#E0CF9F',
          500: '#D4AF6A',
          600: '#C9A961',
          700: '#B99458',
        },
        'warm': {
          500: '#D4A574',
          600: '#C99656',
          700: '#B88647',
        },
        'sage': {
          500: '#C4B5A0',
          600: '#B7C7B0',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        arabic: ['Noto Naskh Arabic', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        fadeIn: 'fadeIn 1s ease-in-out',
        slideUp: 'slideUp 0.8s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
