/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crudo: '#FAF8F5',
        bosque: '#1B4332',
        terracota: '#BC6C25',
        hoja: '#2D6A4F',
        ambar: '#D97706',
        tinta: '#1F2937',
      },
    },
  },
  plugins: [],
};
