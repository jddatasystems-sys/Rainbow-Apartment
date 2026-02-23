/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandBg: "#0b0f14",
        brandPanel: "#111827",
        brandGold: "#d6b06a",
        brandGold2: "#b8924a",
        brandText: "#e5e7eb",
        brandMuted: "#9ca3af",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.45)",
      },
      fontFamily: {
        luxury: ['"Playfair Display"', "serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
