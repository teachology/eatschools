/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dragon-red': {
          DEFAULT: '#B91C1C',
          50: '#FCE9E9',
          100: '#F9D3D3',
          200: '#F2A7A7',
          300: '#EB7B7B',
          400: '#E44F4F',
          500: '#D42222',
          600: '#B91C1C',
          700: '#8C1515',
          800: '#5F0E0E',
          900: '#320707',
        },
        'dragon-gold': {
          DEFAULT: '#D97706',
          50: '#FEF5E7',
          100: '#FDEBD0',
          200: '#FBD6A1',
          300: '#F9C272',
          400: '#F7AD43',
          500: '#F59914',
          600: '#D97706',
          700: '#A75C05',
          800: '#743E03',
          900: '#422302',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};