import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#07070b",
          panel: "#0f0f17",
          card: "#14141f",
          elevated: "#1a1a28",
        },
        border: {
          subtle: "#22222e",
          strong: "#2e2e3f",
        },
        accent: {
          cyan: "#00e5ff",
          purple: "#b14aff",
          magenta: "#ff3ea5",
          lime: "#a8ff3e",
        },
        signal: {
          high: "#22d3a0",
          mid: "#f5b942",
          low: "#ff5470",
        },
        text: {
          primary: "#f5f7fb",
          secondary: "#b4b7c5",
          muted: "#6e7185",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(0, 229, 255, 0.18)",
        "glow-purple": "0 0 24px rgba(177, 74, 255, 0.18)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
