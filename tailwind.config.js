/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#FFE8E0'
      },
      borderRadius: {
        'none':'0px',
        'sm':'2px',
        DEFAULT:'4px',
        'md':'8px',
        'lg':'12px',
        'xl':'16px',
        '2xl':'20px',
        '3xl':'24px',
        'full':'9999px',
        'button':'4px'
      }
    },
  },
  plugins: [],
}