/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1B22",
          light: "#123B33",
        },
        brand: {
          teal: "#14B8A6",
          blue: "#2563EB",
          green: "#16A34A",
          greenDark: "#15803D",
        },
        azure: "#DBE9F4",
        ink: "#0F172A",
        muted: "#64748B",
        surface: "#F5F7FA",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(11, 27, 34, 0.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        fillBar: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        popIn: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        fillBar: "fillBar 1s ease-out forwards",
        popIn: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards",
      },
    },
  },
  plugins: [],
};
