/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C5A059',
          light: '#D4AF37',
          dark: '#A68645',
        },
        dark: {
          DEFAULT: '#121212',
          lighter: '#1A1A1A',
          border: '#2A2A2A',
        },
      },
    },
  },
  plugins: [],
};
