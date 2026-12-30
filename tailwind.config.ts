import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        shelf: "rgb(var(--shelf) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        nested: "rgb(var(--nested) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        body: "rgb(var(--body) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        link: "rgb(var(--link) / <alpha-value>)",
        cobalt: { DEFAULT: "#2563EB", hover: "#1D4ED8" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        wordmark: ["var(--font-instrument)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "hero-rise": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "hero-rise": "hero-rise 300ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
