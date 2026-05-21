import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        mist: "#f6f8fb",
        line: "#e7ecf3",
        brand: "#2563eb",
        lemon: "#f8c945",
        leaf: "#12a970",
        danger: "#e5484d"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 32, 42, 0.10)"
      }
    }
  },
  plugins: [forms]
};

export default config;
