/** @type {import('tailwindcss').Config} */
export default {
 content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
 theme: {
  extend: {
   animation: {
    'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    'slide-in': 'slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    'scale-up': 'scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    'pulse-soft': 'pulse-soft 2s infinite ease-in-out',
   },
   keyframes: {
    fadeIn: {
     from: { opacity: '0', transform: 'translateY(15px)' },
     to: { opacity: '1', transform: 'translateY(0)' },
    },
    slideInRight: {
     from: { transform: 'translateX(20px)', opacity: '0' },
     to: { transform: 'translateX(0)', opacity: '1' },
    },
    scaleUp: {
     from: { transform: 'scale(0.95)', opacity: '0' },
     to: { transform: 'scale(1)', opacity: '1' },
    },
    'pulse-soft': {
     '0%, 100%': { opacity: '1' },
     '50%': { opacity: '0.7' },
    },
   },
  },
 },
 plugins: [],
}
