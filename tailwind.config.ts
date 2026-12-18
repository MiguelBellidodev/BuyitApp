import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        buyit: {
          coral: "#FF6F61",
          pink: "#FA709A",
          magenta: "#D946EF",
          purple: "#A855F7",
          violet: "#7C3AED",
          indigo: "#6366F1",
          deep: "#4338CA",
          dark: "#0D0B1C",
          surfaceDark: "#16132C",
          slate: "#131127",
          light: "#FAFAFC",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundImage: {
        "buyit-gradient": "linear-gradient(135deg, #FF6F61 0%, #D946EF 45%, #6366F1 80%, #4338CA 100%)",
        "buyit-gradient-radial": "radial-gradient(circle at top right, #FA709A 0%, #7C3AED 50%, #0D0B1C 100%)",
        "buyit-badge": "linear-gradient(90deg, #FF6F61 0%, #D946EF 100%)",
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
        "slide-down": "slide-down 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
