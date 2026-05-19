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
        gym: {
          black:   "#080808",
          dark:    "#0D0D0D",
          card:    "#111111",
          border:  "#1A1A1A",
          muted:   "#242424",
          surface: "#181818",
        },
        neon: {
          blue:  "#00D4FF",
          "blue-dim": "#0099BB",
          gold:  "#FFB800",
          "gold-dim": "#CC9200",
          turf:  "#39D353",
          "turf-dim": "#2AAA40",
          red:   "#FF3B3B",
        },
      },
      fontFamily: {
        sans:    ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter:  "-0.03em",
        athletic: "0.12em",
        wide2:    "0.2em",
      },
      animation: {
        "fade-in":       "fadeIn 0.5s ease-out forwards",
        "fade-up":       "fadeUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.4s ease-out forwards",
        "pulse-neon":    "pulseNeon 2.5s ease-in-out infinite",
        "glow-pulse":    "glowPulse 3s ease-in-out infinite",
        "counter-up":    "counterUp 1s ease-out forwards",
        shimmer:         "shimmer 2.5s infinite",
        "border-glow":   "borderGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseNeon: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(0,212,255,0.4)" },
          "50%":      { opacity: "0.7", boxShadow: "0 0 40px rgba(0,212,255,0.2)" },
        },
        glowPulse: {
          "0%, 100%": { textShadow: "0 0 20px rgba(0,212,255,0.6)" },
          "50%":      { textShadow: "0 0 40px rgba(0,212,255,0.9), 0 0 80px rgba(0,212,255,0.4)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        borderGlow: {
          "0%, 100%": { borderColor: "rgba(0,212,255,0.2)" },
          "50%":      { borderColor: "rgba(0,212,255,0.6)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gym-hero": "linear-gradient(165deg, #080808 0%, #0D1A1A 40%, #080808 100%)",
        "card-shine": "linear-gradient(145deg, #181818 0%, #111111 50%, #141414 100%)",
        "neon-blue": "linear-gradient(135deg, #00D4FF 0%, #0099BB 100%)",
        "neon-gold": "linear-gradient(135deg, #FFB800 0%, #CC7700 100%)",
        "turf-gradient": "linear-gradient(135deg, #39D353 0%, #2AAA40 100%)",
        shimmer: "linear-gradient(90deg, transparent 25%, rgba(0,212,255,0.06) 50%, transparent 75%)",
        "glass-dark": "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
      },
      boxShadow: {
        "glow-blue":     "0 0 30px rgba(0,212,255,0.25), 0 0 60px rgba(0,212,255,0.1)",
        "glow-blue-sm":  "0 0 15px rgba(0,212,255,0.2)",
        "glow-gold":     "0 0 30px rgba(255,184,0,0.25), 0 0 60px rgba(255,184,0,0.1)",
        "glow-gold-sm":  "0 0 15px rgba(255,184,0,0.2)",
        "glow-turf":     "0 0 20px rgba(57,211,83,0.25)",
        "card-dark":     "0 4px 32px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.04) inset",
        "card-hover":    "0 8px 48px rgba(0,0,0,0.9), 0 0 0 1px rgba(0,212,255,0.15)",
        "premium-card":  "0 0 0 1px rgba(255,255,255,0.06), 0 4px 32px rgba(0,0,0,0.6)",
        "inner-glow":    "inset 0 1px 0 rgba(255,255,255,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
