import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#404E3B",
        paper: "#E6E6E6",
        gold: "#7B9669",
        "gold-light": "#BAC8B1",
        line: "#6C8480",
        border: "#6C8480",
        background: "#E6E6E6",
        foreground: "#404E3B",
        ring: "#7B9669",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      boxShadow: {
        gold: "0 12px 35px rgba(201, 162, 39, 0.13)",
      },
    },
  },
  plugins: [],
};

export default config;
