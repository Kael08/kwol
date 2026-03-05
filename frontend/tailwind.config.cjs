/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,jsx,js}"],
  theme: {
    extend: {
      colors: {
        "kw-bg": "#e7eaf9",
        "kw-primary": "#265ff3",
        "kw-primary-hover": "#6da0ff",
        "kw-primary-active": "#1450df",
        "kw-gray-btn": "#e7ebf3",
        "kw-gray-btn-hover": "#f4f5f8"
      },
      boxShadow: {
        header: "0 4px 16px rgba(0,0,0,0.08)"
      },
      borderRadius: {
        card: "24px"
      }
    }
  },
  plugins: []
};

