/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cinema: {
          bg:      '#0D0D0D',
          surface: '#161616',
          raised:  '#1E1E1E',
          border:  '#2C2C2C',
          muted:   '#5A5A65',
          body:    '#A8A8B3',
          text:    '#D0D0D8',
          white:   '#F2F2F4',
          amber:   '#E8A020',
          'amber-light': '#F0AD30',
          gold:    '#C8922A',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.1em',
      }
    },
  },
  plugins: [],
}
