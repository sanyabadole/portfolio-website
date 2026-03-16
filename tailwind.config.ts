import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        void: "#1b1d31",
        cosmos: "#441748",
        mauve: "#903249",
        rose: "#a34054",
        amber: "#e8a678",
        blush: "#e8c1c8",
        offwhite: "#f5f0ff",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "var(--font-body)", "sans-serif"],
        display: ["var(--font-cormorant)", "var(--font-display)", "serif"],
        mono: ["var(--font-dm-mono)", "var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
