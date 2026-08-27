import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0A4FAF',
          light: '#3D7AE8',
          soft: '#EBF2FF',
        },
      },
      boxShadow: {
        soft: '0 18px 50px rgba(10, 79, 175, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
