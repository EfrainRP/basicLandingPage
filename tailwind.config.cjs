/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'panel-blue-light': '#E6F7FF',
        'panel-blue': '#2DA4F8',
        'panel-orange': '#FF7A18'
      }
    }
  },
  plugins: [],
}