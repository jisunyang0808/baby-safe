import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans KR"', 'sans-serif'],
        serif: ['"DM Serif Display"', 'serif'],
      },
      colors: {
        primary: '#0070f3',
        danger: '#e53e3e',
        warning: '#dd6b20',
        safe: '#38a169',
      },
    },
  },
  plugins: [],
};

export default config;
