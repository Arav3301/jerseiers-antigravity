/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#050505',
        'text-primary': '#F0EDE8',
        'crimson': '#DC143C',
        'blood-red': '#8B0000',
        'muted': '#333333',
        'gold': '#C0A060',
      },
      fontFamily: {
        'bebas': ['"Bebas Neue"', 'cursive'],
        'barlow': ['"Barlow Condensed"', 'sans-serif'],
        'mono': ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
