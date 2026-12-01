/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Add this line to scan all files in src folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}