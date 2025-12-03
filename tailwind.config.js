/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // نکته مهم برای دو تم
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["IRANSansXV", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#0f9b5c",   // سبز ایرانی اصلی هخامنش
          soft: "#1ccf7a",
          dark: "#0a3b28",
        },
      },
    },
  },
  plugins: [],
};
