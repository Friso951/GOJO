import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#1a1a1a",
        text: "#1a1a1a",
        gold: "#b47413",
        "deep-red": "#591202",
        "off-white": "#faf7f2",
        accent: "#F2CB07",
        // Legacy aliases kept for compatibility
        "gojo-gold": "#b47413",
        "gojo-red": "#591202",
        "gojo-offwhite": "#faf7f2",
        "gojo-accent": "#F2CB07",
      },
      fontFamily: {
        headline: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-archivo)", "system-ui", "sans-serif"],
        // Legacy alias
        heading: ["var(--font-cormorant)", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
