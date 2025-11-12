import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f2ff',
          100: '#c9e4ff',
          200: '#a8d4ff',
          300: '#78bbfd',
          400: '#4aa3fd',
          500: '#3399ff',
          600: '#255c92',
          700: '#084583',
          800: '#003466',
          900: '#011d3a',
        },
        industrial: {
          dark: '#011d3a',
          gray: '#003466',
          steel: '#255c92',
          light: '#c9e4ff',
          gold: '#948639',
        },
        accent: {
          gold: '#948639',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #5ca9e0 0%, #255c92 55%, #011d3a 100%)',
        'navy-gradient': 'linear-gradient(135deg, #011d3a 0%, #003466 60%, #000446 100%)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
