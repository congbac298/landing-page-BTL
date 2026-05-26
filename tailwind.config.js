/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        omoda: {
          cyan: '#00f2fe',
          purple: '#9b51e0',
          pink: '#ff007f',
          bg: '#080808',
          bgSecondary: '#121212',
          glow: 'rgba(0, 242, 254, 0.15)',
        },
        jaecoo: {
          emerald: '#008060',
          deepGreen: '#0f523c',
          bronze: '#bfa37a',
          bg: '#0b0e0d',
          bgSecondary: '#141817',
          glow: 'rgba(0, 128, 96, 0.15)',
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #080808 0%, #121212 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #0b0e0d 0%, #141817 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
