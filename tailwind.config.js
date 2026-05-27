/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#222833',
        'primary-dark': '#090a0c',
        'primary-light': '#2c3e50',
        secondary: '#cc3333',
        'secondary-dark': '#8a1919',
        dark: '#090a0c',
        light: '#F5F5F5',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
