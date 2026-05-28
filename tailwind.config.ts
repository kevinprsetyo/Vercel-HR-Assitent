import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background:           "var(--bg)",
        "background-secondary": "var(--bg-secondary)",
        "background-tertiary":  "var(--bg-tertiary)",
        foreground:           "var(--fg)",
        "foreground-secondary": "var(--fg-secondary)",
        "foreground-muted":   "var(--fg-muted)",
        primary:              "var(--primary)",
        "primary-hover":      "var(--primary-hover)",
        "primary-light":      "var(--primary-light)",
        secondary:            "var(--secondary)",
        accent:               "var(--accent)",
        "card-border":        "var(--border)",
        "card-bg":            "var(--card-bg)",
        success:              "var(--success)",
        warning:              "var(--warning)",
        danger:               "var(--danger)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse at 60% -20%, rgba(37,99,235,0.08), transparent 60%), radial-gradient(ellipse at 100% 50%, rgba(14,165,233,0.06), transparent 50%)",
        "cta-gradient":
          "linear-gradient(135deg, #1E40AF 0%, #2563EB 40%, #0EA5E9 100%)",
        "blue-radial":
          "radial-gradient(ellipse at center, rgba(37,99,235,0.12) 0%, transparent 70%)",
      },
      boxShadow: {
        card:         "0 1px 3px rgba(15,23,42,0.06), 0 4px 16px rgba(15,23,42,0.04)",
        "card-hover": "0 4px 12px rgba(15,23,42,0.08), 0 16px 40px rgba(15,23,42,0.06)",
        button:       "0 1px 2px rgba(37,99,235,0.2), 0 4px 12px rgba(37,99,235,0.15)",
        "button-hover":"0 2px 4px rgba(37,99,235,0.3), 0 8px 24px rgba(37,99,235,0.2)",
        navbar:       "0 1px 0 rgba(15,23,42,0.06), 0 4px 16px rgba(15,23,42,0.04)",
        mockup:       "0 24px 80px rgba(15,23,42,0.12), 0 8px 24px rgba(15,23,42,0.06)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "float":         "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-soft":    "pulse-soft 3s ease-in-out infinite",
        "spin-slow":     "spin 3s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.6" },
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
