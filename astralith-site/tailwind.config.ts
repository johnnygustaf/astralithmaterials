import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        astralith: {
          black: "#05070C",
          navy: "#0D1320",
          gray: "#8B96A7",
          white: "#F5F7FB",
          cyan: "#7AE7FF",
          amber: "#FDBA4D"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(122, 231, 255, 0.08)"
      },
      backgroundImage: {
        "astral-grid": "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)"
      },
      backgroundSize: {
        grid: "120px 120px"
      }
    }
  },
  plugins: []
};

export default config;
