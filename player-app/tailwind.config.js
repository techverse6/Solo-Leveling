/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#00e5ff",
        "primary-dim": "#007a8a",
        danger: "#FF003C",
        "background-light": "#f5f8f8",
        "background-dark": "#0f1115",
        "glass-dark": "rgba(15, 20, 25, 0.7)",
        "glass-border": "rgba(0, 229, 255, 0.3)",
        "surface-dark": "#0f2123",
        "system-gold": "#FFD700",
        "shadow-purple": "#6b21a8",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Noto Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        sm: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "9999px",
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)",
        'circuit-pattern': "linear-gradient(rgba(0, 229, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.03) 1px, transparent 1px)",
        'hex-pattern': "url(\"data:image/svg+xml,%3Csvg width='24' height='40' viewBox='0 0 24 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40c5.523 0 10-4.477 10-10V10c0-5.523 4.477-10 10-10s10 4.477 10 10v20c0 5.523-4.477 10-10 10S0 35.523 0 30V40z' fill='%2300e5ff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'neon': '0 0 5px rgba(0, 229, 255, 0.5), 0 0 10px rgba(0, 229, 255, 0.3)',
        'neon-sm': '0 0 2px rgba(0, 229, 255, 0.7)',
        'neon-red': '0 0 10px rgba(255, 0, 60, 0.5), inset 0 0 20px rgba(255, 0, 60, 0.2)',
        "neon-soft": "0 0 2px theme('colors.primary'), 0 0 5px theme('colors.primary')",
        "neon-gold": "0 0 5px theme('colors.system-gold'), 0 0 10px theme('colors.system-gold')",
        "neon-purple": "0 0 10px theme('colors.shadow-purple'), 0 0 25px theme('colors.shadow-purple')",
      }
    },
  },
  plugins: [],
};
