import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // KFC Pink × White palette
        "kfc-blush": "#FFF0F5",
        "kfc-ivory": "#FFFAF7",
        "kfc-card": "#FFFFFF",
        "kfc-line": "#F3DCE5",
        "kfc-blushdeep": "#F5DEE9",
        "kfc-rose": "#D9829A",
        "kfc-cherry": "#E75480",
        "kfc-berry": "#A8435F",
        "kfc-plum": "#382B35",
        "kfc-plumsoft": "#6E5A66",
        "kfc-plumfaint": "#9A8590",
      },
      boxShadow: {
        "kfc-card": "0 8px 24px -8px rgba(217, 130, 154, 0.18)",
        "kfc-pop": "0 16px 40px -12px rgba(231, 84, 128, 0.28)",
      },
      keyframes: {
        "kfc-fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "kfc-fade-in": "kfc-fade-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
