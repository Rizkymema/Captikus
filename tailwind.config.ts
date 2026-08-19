import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "var(--ink)",
          light: "var(--ink-light)",
        },
        forest: {
          DEFAULT: "var(--forest)",
          deep: "var(--forest-deep)",
        },
        moss: {
          DEFAULT: "var(--moss)",
          light: "var(--moss-light)",
        },
        amber: {
          DEFAULT: "var(--amber)",
          glow: "var(--amber-glow)",
          muted: "var(--amber-muted)",
        },
        earth: {
          DEFAULT: "var(--earth)",
          dark: "var(--earth-dark)",
        },
        mist: {
          DEFAULT: "var(--mist)",
          muted: "var(--mist-muted)",
        },
        line: "var(--line)",
      },
      fontFamily: {
        outfit: ["var(--font-outfit)", "Outfit", "system-ui", "sans-serif"],
        serif: ["var(--font-cinzel)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "Outfit", "system-ui", "sans-serif"],
      },
      animation: {
        "subtle-pulse": "subtlePulse 4s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        subtlePulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
