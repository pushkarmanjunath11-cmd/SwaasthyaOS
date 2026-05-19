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
        brand: {
          blue: "#0EA5E9",
          "blue-dark": "#0284C7",
          "blue-light": "#38BDF8",
          "blue-muted": "#E0F2FE",
        },
        surface: {
          dark: "#0F0F14",
          card: "#16161E",
          border: "#1E1E2A",
          muted: "#2A2A38",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "slide-in-left": "slideInLeft 0.4s ease-out forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient":
          "linear-gradient(135deg, #0F0F14 0%, #0D1B2A 50%, #0F0F14 100%)",
        "card-gradient":
          "linear-gradient(145deg, #16161E 0%, #1A1A26 100%)",
        "blue-gradient":
          "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
        shimmer:
          "linear-gradient(90deg, transparent 25%, rgba(14,165,233,0.1) 50%, transparent 75%)",
      },
      boxShadow: {
        "glow-blue": "0 0 20px rgba(14, 165, 233, 0.3)",
        "glow-blue-sm": "0 0 10px rgba(14, 165, 233, 0.2)",
        card: "0 4px 24px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
