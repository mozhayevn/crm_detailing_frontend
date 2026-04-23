import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/widgets/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        crm: {
          bg: "hsl(var(--color-bg) / <alpha-value>)",
          panel: "hsl(var(--color-panel) / <alpha-value>)",
          panelMuted: "hsl(var(--color-panel-muted) / <alpha-value>)",
          border: "hsl(var(--color-border) / <alpha-value>)",
          text: "hsl(var(--color-text) / <alpha-value>)",
          textMuted: "hsl(var(--color-text-muted) / <alpha-value>)",
          brand: "hsl(var(--color-brand) / <alpha-value>)",
          brandSoft: "hsl(var(--color-brand-soft) / <alpha-value>)"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        panel: "0 1px 2px rgba(15, 23, 42, 0.08), 0 6px 20px rgba(15, 23, 42, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;