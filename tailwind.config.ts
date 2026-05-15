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
        background: "var(--background)",
        foreground: "var(--foreground)",
        emerald: {
          primary: "#1a5c3a",
          secondary: "#2d8653",
        },
        gold: {
          DEFAULT: "#c9962a",
          light: "#f0c654",
        },
        crisis: {
          red: "#c0392b",
        },
        phoenix: {
          orange: "#f97316",
        },
        ink: "#1a1a1a",
        offwhite: "#f7f5f0",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-dmsans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
