/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "cream-blue": "#cfe8fc",
        "cream-orange": "#f6ebe0",
      },
    },
  },
  plugins: [],
};
