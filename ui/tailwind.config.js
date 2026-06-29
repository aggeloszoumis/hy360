/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'base-bg': '#202020',
        'base-splitter': '#232323',
        'dark-0': '#0d0d0d',
        'dark-1': '#101010',
        'dark-2': '#131313',
        'dark-3': '#161616',
        'dark-4': '#191919',
        'dark-5': '#1c1c1c',
        'dark-6': '#1f1f1f',
        'dark-7': '#222222',
        'dark-8': '#252525',
        'dark-9': '#282828',
        'dark-10': '#2b2b2b',
        'accent-text': '#686868',
      },
    },
  },
  plugins: [],
};
