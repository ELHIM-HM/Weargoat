/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      gridTemplateColumns: {
        fill: "repeat(auto-fill, minmax(350px, 1fr))",
      },
      boxShadow: {
        custom: "-1px 30px 61px -19px rgba(0,0,0,0.4) inset",
      },
      maxWidth: {
        "3xl": "1600px",
        "4xl": "1920px",
      },
      screens: {
        xs: "300px",
      },
      keyframes: {
        zoomInOut: {
          "0%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.05)", opacity: "0.8" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },

        slideInLeft: {
          "0%": {
            transform: "translateX(-100%)",
            opacity: 0,
          },
          "100%": {
            transform: "translateX(0)",
            opacity: 1,
          },
        },
        slideInRight: {
          "0%": {
            transform: "translateX(100%)",
            opacity: 0,
          },
          "100%": {
            transform: "translateX(0)",
            opacity: 1,
          },
        },

        leftToRight: {
          to: { width: "100%" },
        },
        slide: {
          "0% , 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-100%)" },
        },
        pulse: {
          "0%, 100%": {
            opacity: 1,
          },
          "50%": {
            opacity: 0.5,
          },
        },
      },
    },
    animation: {
      "slide-in-right": "slideInRight 0.5s ease-in-out forwards",
      "slide-in-left": "slideInLeft 0.5s ease-in-out forwards",
      borderHover: "leftToRight 1s linear forwards",
      slide: "slide 5s infinite",
      "custom-spin": "spin 1s linear infinite",
      pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      zoomInOut: "zoomInOut 1s ease-in-out infinite",
    },
  },
  plugins: [require("tailwind-scrollbar")({ nocompatible: true })],
};
