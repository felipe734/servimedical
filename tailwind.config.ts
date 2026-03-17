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
        navy: {
          DEFAULT: "#053564",
          light: "#0A4A8A",
          dark: "#051D38",
        },
        teal: {
          DEFAULT: "#51BDC5",
          dark: "#3A9EA6",
          light: "#7DD3D8",
        },
        accent: {
          DEFAULT: "#E40138",
        },
        gray: {
          medium: "#929292",
          light: "#DADADA",
          bg: "#F5F5F5",
        },
        text: {
          DEFAULT: "#1F2448",
          secondary: "#929292",
        },
      },
      fontFamily: {
        sans: ["var(--font-lato)", "sans-serif"],
        heading: ["var(--font-barlow-condensed)", "sans-serif"],
        condensed: ["var(--font-roboto-condensed)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(5, 53, 100, 0.12)",
      },
      maxWidth: {
        container: "1280px",
      },
      backgroundImage: {
        "hero-overlay":
          "linear-gradient(135deg, rgba(5, 53, 100, 0.92), rgba(5, 53, 100, 0.78))",
      },
    },
  },
  plugins: [],
};

export default config;
