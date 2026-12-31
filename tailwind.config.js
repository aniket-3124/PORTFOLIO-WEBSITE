/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        limestone: {
          DEFAULT: '#F3F0E9',
          100: '#F3F0E9',
          200: '#E7E2D8',
          300: '#D8D1C5',
        },
        charcoal: {
          DEFAULT: '#292A27',
          light: '#454642',
          muted: '#656661',
          line: '#E8E8E5',
        },
        terracotta: {
          DEFAULT: '#B56F52',
          hover: '#9D5E45',
          subtle: '#E6CFC4',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Helvetica Now Text"', '"Helvetica Now Display"', '"Helvetica Now"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        'editorial': '2px',
      },
      maxWidth: {
        'editorial': '1320px',
      },
      spacing: {
        '4.5': '18px',
        '18': '72px',
        '28': '112px',
        '30': '120px',
        '40': '160px',
      },
      aspectRatio: {
        '16/9': '16 / 9',
        '4/3': '4 / 3',
        '3/4': '3 / 4',
      },
    },
  },
  plugins: [],
};
