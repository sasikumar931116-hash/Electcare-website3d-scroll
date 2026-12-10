/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-dark': 'var(--primary-hover)',
        secondary: 'var(--blue)',
        'secondary-light': 'var(--primary-text)',
        'brand-blue': 'var(--blue)',
        'brand-green': 'var(--green)',
        'brand-gray': 'var(--grey)',
        'brand-gray-light': 'var(--bg)',
        'brand-dark': 'var(--text)',
      },
      fontFamily: {
        sans: ['Inter Variable', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
