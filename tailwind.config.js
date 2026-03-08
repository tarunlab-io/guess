/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0f172a",
        primary: "#3b82f6",
        secondary: "#1e293b",
        accent: "#10b981",
        danger: "#ef4444",
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'explode': 'explode 0.5s ease-out forwards',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(16, 185, 129, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(16, 185, 129, 0.6)' },
        },
        explode: {
          '0%': { transform: 'scale(1)', opacity: 1 },
          '50%': { transform: 'scale(1.2)', opacity: 0.8 },
          '100%': { transform: 'scale(0.8)', opacity: 0 },
        }
      }
    },
  },
  plugins: [],
}
