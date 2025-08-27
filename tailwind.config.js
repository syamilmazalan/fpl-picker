/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'fpl-blue': '#37003c',
        'fpl-green': '#00ff85',
        'fpl-red': '#ff2882',
        'fpl-yellow': '#ffd700',
      },
    },
  },
  plugins: [],
}
