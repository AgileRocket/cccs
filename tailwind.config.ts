import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cccs: {
          purple: {
            primary: "var(--color-cccs-purple-primary)",
            accent: "var(--color-cccs-purple-accent)",
            light: "var(--color-cccs-purple-light)",
          },
          gray: {
            dark: "var(--color-cccs-gray-dark)",
          },
        },
      },
      fontFamily: {
        primary: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-poppins)", "sans-serif"],
        accent: ["var(--font-dm-sans)", "sans-serif"],
      },
      screens: {
        'cccs-tablet': '810px',
        'cccs-desktop': '1200px',
      },
    },
  },
  plugins: [],
};

export default config;
