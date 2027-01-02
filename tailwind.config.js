/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#243247',
          deep: '#1c2839',
          soft: '#2d3d55',
        },
        parchment: {
          DEFAULT: '#e7ddcc',
          bright: '#f2ebde',
          dim: '#d8ccb6',
        },
        gold: {
          DEFAULT: '#c5a059',
          deep: '#b89a58',
          soft: '#d9bc80',
          faint: '#e8d6ab',
        },
        crimson: {
          DEFAULT: '#7a2021',
          deep: '#5e1617',
        },
        pine: '#2d4739',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        letter: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        amiri: ['Amiri', 'Georgia', 'serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.18em',
      },
    },
  },
  plugins: [],
};
