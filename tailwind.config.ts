import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF0F8",
          100: "#D6DBEC",
          200: "#A8B1D2",
          300: "#7A86B8",
          400: "#4F5E9F",
          500: "#2E3F86",
          600: "#1F2F73",
          700: "#1A2B6B",
          800: "#142156",
          900: "#0B1640",
          950: "#060B26",
        },
        brand: {
          50: "#FFF3EC",
          100: "#FFE0CC",
          200: "#FFBF99",
          300: "#FB9E66",
          400: "#F58044",
          500: "#F26522",
          600: "#D9501A",
          700: "#B33E14",
          800: "#8A2F10",
          900: "#5C1F0A",
        },
      },
      fontFamily: {
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-lexend)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(242,101,34,0.18), transparent 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out both",
        "fade-in": "fadeIn 1s ease-out both",
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      boxShadow: {
        glow: "0 20px 60px -20px rgba(242,101,34,0.5)",
        "navy-glow": "0 20px 60px -20px rgba(26,43,107,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
