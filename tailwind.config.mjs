/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        wine: '#521e36',
        rose: '#d985a7',
        cream: '#fff9f4',
        blush: '#f7dfe5',
        gold: '#c99a6b',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Manrope', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        velvet: '0 25px 60px rgba(82, 30, 54, 0.18)',
      },
    },
  },
  plugins: [],
};
