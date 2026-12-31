export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        purple: {
          950: "#120224",
          900: "#1a0433",
          850: "#240543",
          800: "#2e0854",
          700: "#4c0f86",
          600: "#6d18bd",
          500: "#8b2de6",
          400: "#a855f7",
          300: "#c084fc",
          200: "#d8b4fe",
          100: "#f3e8ff",
          50: "#faf5ff",
        },
        forest: {
          950: "#120224",
          900: "#1a0433",
          800: "#240543",
          700: "#581c87",
          600: "#6d18bd",
        },
        ivory: {
          DEFAULT: "#FAF7FD",
          50: "#FFFFFF",
          200: "#F6F1FE",
          300: "#ECE2FC",
        },
        charcoal: {
          DEFAULT: "#22053d",
          800: "#2e0854",
          600: "#4f3e66",
          500: "#6c5b82",
        },
        brass: {
          DEFAULT: "#a855f7",
          light: "#c084fc",
        },
      },
      fontFamily: {
        sans: ["Satoshi", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      keyframes: {
        "photo-row": { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        "photo-row": "photo-row 60s linear infinite",
      },
    },
  },
};
