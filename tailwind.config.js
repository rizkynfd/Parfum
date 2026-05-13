/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          50: '#F5F5F5',
          100: '#CFCFCF',
          200: '#B8B8B8',
          300: '#D6C6B8',
          400: '#9C8A7A',
          500: '#7A6B5D',
          600: '#5A4E42',
          700: '#3A3028',
          800: '#1B1B1B',
          900: '#0F0F0F',
        },
        gold: {
          DEFAULT: '#D4AF6A',
          light: '#E8CFA0',
          dark: '#A88040',
        },
        accent: '#D6C6B8',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '10xl': '10rem',
        '12xl': '12rem',
        '15xl': '15rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'smoke': 'smoke 8s ease-in-out infinite',
        'grain': 'grain 0.5s steps(1) infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
        'rotate-slow': 'rotate-slow 20s linear infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-18px) rotate(1deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        smoke: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0.3' },
          '50%': { transform: 'translateY(-40px) scaleX(1.4)', opacity: '0.1' },
          '100%': { transform: 'translateY(-80px) scaleX(0.8)', opacity: '0' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-2%, -3%)' },
          '20%': { transform: 'translate(3%, 2%)' },
          '30%': { transform: 'translate(-2%, 4%)' },
          '40%': { transform: 'translate(4%, -2%)' },
          '50%': { transform: 'translate(-3%, 3%)' },
          '60%': { transform: 'translate(2%, -4%)' },
          '70%': { transform: 'translate(-4%, 2%)' },
          '80%': { transform: 'translate(3%, -3%)' },
          '90%': { transform: 'translate(-2%, 2%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 106, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(212, 175, 106, 0.7), 0 0 100px rgba(212, 175, 106, 0.3)' },
        },
        'rotate-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px rgba(212, 175, 106, 0.3)' },
          '100%': { textShadow: '0 0 40px rgba(212, 175, 106, 0.8), 0 0 80px rgba(212, 175, 106, 0.3)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
        'shimmer-gold': 'linear-gradient(90deg, transparent 0%, rgba(212,175,106,0.4) 50%, transparent 100%)',
        'vignette': 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.9) 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'luxury': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}
