/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        cream: "#F5F0E8",
        ink: "#0D0D0D",
        accent: "#FF4D00",
        muted: "#8A8A8A",
        card: "#141414",
        border: "#222222",
      },
    },
  },
  plugins: [],
}
