/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#19461a",
        gold: "#D4AF37",
        purple: "#5B2C83",
        space: "#05060a",
        nebula: "#0b1020"
      },
      backgroundImage: {
        "space-gradient":
          "radial-gradient(circle at top, #0b1020, #05060a 70%)",
        "nebula-glow":
          "radial-gradient(circle at center, rgba(91,44,131,0.25), transparent 70%)"
      },
      fontFamily: {
        futuristic: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
