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
          dark: '#0d1b2a',
          light: '#1b263b',
        },
        accent: {
          orange: '#e67e22',
          secondary: '#3498db',
          blue: '#2980b9',
          teal: '#1abc9c',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      }
    },
  },
  plugins: [],
}
