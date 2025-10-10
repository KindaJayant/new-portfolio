/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
   extend: {
  colors: {
    // your palette
    plum0: "#1B0C1A", // darkest
    plum1: "#2D222F",
    plum2: "#4B2138",
    plum3: "#6D3C52",
    plum4: "#765D67",
    peach: "#FADCD5",

    // app tokens
    bg: "#1B0C1A",
    card: "#2D222F",
    text: "#F5F2F4",
    muted: "#CBBFC6",
    accent: { DEFAULT: "#6D3C52", soft: "#FADCD5" },
  },
  boxShadow: {
    glow: "0 0 40px rgba(250, 220, 213, .18)",
  },
  fontFamily: {
    sans: ["Geist Sans", "Inter", "ui-sans-serif", "system-ui"],
    mono: ["Geist Mono", "ui-monospace", "SFMono-Regular"],
  },
}

  },
  plugins: [],
};
