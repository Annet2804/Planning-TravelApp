/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./**/*.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        "dm-sans": ["DM Sans", "sans-serif"],
        yeseva: ["Yeseva One", "serif"],
      },

      colors: {
        mainBackWhite: "#ffffff",
        mainBack2Grey: "#EFF9FF",
        mainText2Grey: "#E0F2FE",
        mainTextBlack: "#262626",
        mainRed: "#FF004C",
        mainYellow: "#FFC800",

        bgBlue: "#015AD0",
      },

      screens: {
        "2xl": "1500px",
        xl: "1300px",
        "xl-lg": "1100px",
        lg: "992px",
        md: "768px",
        "md-sm": "500px",
        sm: "480px",
        xs: "200px",
      },
    },
  },
  plugins: [],
};
