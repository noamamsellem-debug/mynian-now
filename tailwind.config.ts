import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Tokens shadcn / radix : pilotés par variables CSS HSL
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },

        // Tokens sémantiques Asara
        navy: {
          DEFAULT: "hsl(var(--asara-navy))",
          foreground: "hsl(var(--asara-navy-foreground))",
        },
        gold: {
          DEFAULT: "hsl(var(--asara-gold))",
          foreground: "hsl(var(--asara-gold-foreground))",
        },
        cream: {
          DEFAULT: "hsl(var(--asara-cream))",
        },
        burgundy: {
          DEFAULT: "hsl(var(--asara-burgundy))",
          foreground: "hsl(var(--asara-burgundy-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--asara-success))",
          foreground: "hsl(var(--asara-success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--asara-warning))",
          foreground: "hsl(var(--asara-warning-foreground))",
        },
        // Tokens spécifiques calendrier
        feast: "hsl(var(--asara-feast))",
        fast: "hsl(var(--asara-fast))",
        shabbat: "hsl(var(--asara-shabbat))",
        roshhodesh: "hsl(var(--asara-roshhodesh))",
      },
      fontFamily: {
        // Liées aux variables CSS définies dans app/layout.tsx
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "ui-serif", "Georgia", "serif"],
        hebrew: ["var(--font-frank-ruhl)", "var(--font-cormorant)", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        // Carte douce inspirée des maquettes
        card: "0 1px 2px 0 rgb(26 44 78 / 0.04), 0 4px 16px -4px rgb(26 44 78 / 0.08)",
        elevated:
          "0 2px 4px 0 rgb(26 44 78 / 0.06), 0 12px 32px -8px rgb(26 44 78 / 0.16)",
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
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.25s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
