/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        amber: {
          primary: '#BA7517',
          light: '#D4900E',
          dark: '#9A6010',
          50: '#FEF9EE',
          100: '#FDF0D0',
          200: '#FBDE9D',
          300: '#F8C561',
          400: '#F5A623',
          500: '#BA7517',
          600: '#9A6010',
          700: '#7A4C0D',
          800: '#5E390A',
          900: '#422807',
        },
        cream: {
          50: '#FAFAF8',
          100: '#F5F4EF',
          200: '#EDE9DF',
          300: '#E0D9CC',
        },
        stone: {
          850: '#1C1C1C',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
