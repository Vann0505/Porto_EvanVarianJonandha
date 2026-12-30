/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        valley: {
          bg: "rgb(var(--bg-page-rgb) / <alpha-value>)",
          alt: "rgb(var(--bg-alt-rgb) / <alpha-value>)",
          surface: "rgb(var(--bg-surface-rgb) / <alpha-value>)",
          elevated: "rgb(var(--bg-elevated-rgb) / <alpha-value>)",
          inset: "rgb(var(--bg-inset-rgb) / <alpha-value>)",
          border: "rgb(var(--border-subtle-rgb) / <alpha-value>)",
          strong: "rgb(var(--border-strong-rgb) / <alpha-value>)",
          ink: "rgb(var(--text-primary-rgb) / <alpha-value>)",
          muted: "rgb(var(--text-secondary-rgb) / <alpha-value>)",
          soft: "rgb(var(--text-muted-rgb) / <alpha-value>)",
          accent: "rgb(var(--accent-primary-rgb) / <alpha-value>)",
          "accent-hover": "rgb(var(--accent-hover-rgb) / <alpha-value>)",
          "accent-fg": "rgb(var(--accent-fg-rgb) / <alpha-value>)",
          warm: "var(--accent-warm)",
          sky: "var(--accent-sky)",
          wood: "var(--wood-frame)",
          "wood-dark": "var(--wood-dark)",
        },
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        pixel: ["Silkscreen", "monospace"],
      },
      boxShadow: {
        valley: "var(--shadow-card)",
        "valley-hover": "var(--shadow-card-hover)",
        pixel: "var(--shadow-pixel)",
      },
    },
  },
  plugins: [],
};
