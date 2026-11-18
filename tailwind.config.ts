import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: { glow: "0 20px 60px rgba(79,70,229,.2)" },
      backgroundImage: { grid: "linear-gradient(to right, rgb(226 232 240 / .5) 1px, transparent 1px), linear-gradient(to bottom, rgb(226 232 240 / .5) 1px, transparent 1px)" },
    },
  },
  plugins: [],
};

export default config;
