/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'rgb(250 245 255)',
          100: 'rgb(243 232 255)',
          200: 'rgb(233 213 255)',
          300: 'rgb(216 180 254)',
          400: 'rgb(192 132 252)',
          500: 'rgb(168 85 247)',
          600: 'rgb(147 51 234)',
          700: 'rgb(126 58 242)',
          800: 'rgb(107 33 168)',
          900: 'rgb(88 28 135)',
        },
        dark: {
          100: 'rgb(31 41 55)',
          200: 'rgb(17 24 39)',
          300: 'rgb(15 23 42)',
        }
      },
    },
  },
}