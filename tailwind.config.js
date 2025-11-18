/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f7ff",
          100: "#ebefff",
          200: "#d6dfff",
          300: "#b3c2ff",
          400: "#8099ff",
          500: "#667eea",
          600: "#4d5dd6",
          700: "#3d49a3",
          800: "#303870",
          900: "#24293d",
        },
      },
    },
  },
  plugins: [],
};
