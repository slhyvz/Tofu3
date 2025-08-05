/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./static/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'tofu-green': '#22c55e',
      }
    },
  },
  plugins: [],
} 