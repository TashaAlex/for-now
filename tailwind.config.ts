import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f7f4ef",
        ink: "#1f1e1a",
        muted: "#706c63",
        accent: "#7b8f88",
        line: "#ded8cf"
      }
    }
  },
  plugins: []
};

export default config;