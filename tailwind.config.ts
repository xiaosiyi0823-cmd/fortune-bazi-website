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
        ink: "#171310",
        cinnabar: "#9d2f25",
        gold: "#c99a46",
        paper: "#f7efe1",
        jade: "#1d5c55"
      },
      boxShadow: {
        warm: "0 22px 80px rgba(23, 19, 16, 0.16)",
        lift: "0 14px 40px rgba(23, 19, 16, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
