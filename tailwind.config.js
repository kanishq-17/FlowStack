/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        indigo: { DEFAULT: "#6366f1", 400: "#818cf8", 600: "#4f46e5" },
        cyan: { DEFAULT: "#06b6d4", 400: "#22d3ee", 600: "#0891b2" },
        dark: {
          base: "#0a0a0f",
          surface: "#111118",
          card: "#1a1a24",
          elevated: "#22222f",
          border: "#2e2e3d",
        },
        light: {
          base: "#f8f9ff",
          surface: "#ffffff",
          card: "#f1f1fa",
          border: "#e4e4f0",
        },
        success: "#22c55e",
        warning: "#f59e0b",
        danger: "#ef4444",
        goal: "#8b5cf6",
      },
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
