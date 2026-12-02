import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#33314e",
        blush: "#f8e2eb",
        paper: "#fffdf8",
        envelope: "#fdf6df",
        rose: "#f4a4c0",
        sun: "#ffd75e",
        sky: "#cfe8f6",
        lavender: "#e8d8ff",
        mint: "#d7f5e5",
        peach: "#ffd8c2",
      },
      fontFamily: {
        ui: ["Urbanist", "ui-sans-serif", "system-ui", "sans-serif"],
        caveat: ["Caveat", "cursive"],
        indie: ["'Indie Flower'", "cursive"],
        twinkle: ["'Twinkle Star'", "cursive"],
        dancing: ["'Dancing Script'", "cursive"],
      },
      maxWidth: {
        page: "920px",
        narrow: "520px",
        ideas: "440px",
      },
    },
  },
  plugins: [],
};

export default config;
