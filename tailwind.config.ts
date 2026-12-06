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
        maroon: {
          DEFAULT: "#6B1D2F",
          dark: "#4A121F",
          light: "#8A2840",
        },
        cream: {
          DEFAULT: "#FFF8EC",
          warm: "#F7EAD3",
        },
      },
    },
  },
  plugins: [],
};

export default config;
