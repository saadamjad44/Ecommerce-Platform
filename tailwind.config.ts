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
        charcoal: {
          DEFAULT: '#2C2C2C',
          light: '#3A3A3A',
          dark: '#1A1A1A',
        },
        rosegold: {
          DEFAULT: '#B76E79',
          light: '#D4949E',
          dark: '#9A5A64',
        },
        cream: {
          DEFAULT: '#F5F1ED',
          light: '#FAF8F6',
          dark: '#E8E1D9',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E5C963',
          dark: '#B8941F',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
      },
      maxWidth: {
        '8xl': '1440px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
      },
    },
  },
  plugins: [],
};
export default config;
