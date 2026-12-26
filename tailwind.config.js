/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // The page itself stays black, white and grey so the only colour comes from the buildings.
      colors: {
        ink: '#15181a',
        graphite: '#50585c',
        line: '#d3d8da',
        mist: '#eff1f1',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans KR"', '"Apple SD Gothic Neo"', '"Malgun Gothic"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
