/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zapas: {
          dark: '#111827',
          gray: '#1f2937',
          light: '#374151',
          green: '#10b981',
          text: '#f3f4f6'
        }
      }
    },
  },
  plugins: [],
}
