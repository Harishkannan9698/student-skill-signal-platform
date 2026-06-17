/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          foreground: "var(--warning-foreground)",
        },
        grade: {
          s: "var(--grade-s)",
          a: "var(--grade-a)",
          b: "var(--grade-b)",
          c: "var(--grade-c)",
          d: "var(--grade-d)",
        },
        // Explicit vivid palette for direct use
        cyan: {
          400: "oklch(0.78 0.18 200)",
          500: "oklch(0.72 0.20 200)",
        },
        emerald: {
          400: "oklch(0.72 0.20 155)",
          500: "oklch(0.65 0.20 155)",
        },
        amber: {
          400: "oklch(0.85 0.18 75)",
          500: "oklch(0.78 0.18 75)",
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.4)",
        "card-md": "0 4px 16px rgba(0,0,0,0.5)",
        "card-lg": "0 8px 30px rgba(0,0,0,0.6)",
        "glow-cyan": "0 0 20px rgba(0,212,255,0.35)",
        "glow-cyan-lg": "0 0 40px rgba(0,212,255,0.5)",
        "glow-emerald": "0 0 20px rgba(0,255,136,0.35)",
        "glow-amber": "0 0 20px rgba(255,184,0,0.45)",
        "glow-amber-lg": "0 0 40px rgba(255,184,0,0.6)",
        "header": "0 1px 0 rgba(0,212,255,0.2), 0 4px 20px rgba(0,0,0,0.5)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "badge-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.06)", opacity: "0.88" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 16px rgba(255,184,0,0.5), 0 0 32px rgba(255,184,0,0.2)" },
          "50%": { boxShadow: "0 0 28px rgba(255,184,0,0.8), 0 0 56px rgba(255,184,0,0.35)" },
        },
        "scan-line": {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(100vh)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.4s ease-out",
        "spin-slow": "spin-slow 2s linear infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "badge-pulse": "badge-pulse 2s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};
