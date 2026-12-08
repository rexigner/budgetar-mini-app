/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f1f4f0",
        card: "#fff",
        ink: "#17211c",
        mut: "#5b6a62",
        line: "#d5ddd7",
        green: "#1f6b45",
        tag: "#ffd93b",
        bad: "#c8321f",
      },
    },
  },
  plugins: [],
};