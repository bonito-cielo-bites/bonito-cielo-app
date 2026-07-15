/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#5879d8',
          blueDark: '#4361b0',
          lilac: '#bda9e5',
          pink: '#e2a9ef',
          orange: '#e24c04',
          orangeDark: '#c44203',
          navy: '#1a1a24',
          purple: '#675EA6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
