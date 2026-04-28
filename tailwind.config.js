/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9C27B0',
        secondary: '#E91E63',
        accent: '#D4537E',
        rose: {
          50: '#FDF7FB',
          100: '#FBEAF0',
          200: '#F8D5E5',
          300: '#F4C0D1',
          400: '#ED93B1',
          500: '#D4537E',
          600: '#993556',
          700: '#72243E',
        },
        purple: {
          50: '#F3E5F5',
          100: '#E1BEE7',
          500: '#9C27B0',
          600: '#7B1FA2',
        },
        pink: {
          500: '#E91E63',
          600: '#C2185B',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-romantic': 'linear-gradient(135deg, rgba(233, 30, 99, 0.05) 0%, rgba(156, 39, 176, 0.05) 100%)',
        'gradient-hero': 'linear-gradient(135deg, rgba(253, 247, 251, 0.9) 0%, rgba(248, 248, 248, 0.9) 100%)',
      },
    },
  },
  plugins: [],
}
