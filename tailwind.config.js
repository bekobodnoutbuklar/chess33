/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        board: {
          light: '#f0d9b5',
          dark: '#b58863',
          lightAlt: '#fff3e0',
          darkAlt: '#d4a574',
        },
        piece: {
          white: '#ffffff',
          black: '#1a1a1a',
        },
        timer: {
          bg: '#1e1e1e',
          text: '#ffffff',
          warning: '#ff6b6b',
          critical: '#ff3333',
        },
        ui: {
          bg: '#0f0f0f',
          card: '#1a1a1a',
          border: '#333333',
          text: '#eaeaea',
          muted: '#888888',
          accent: '#d4a574',
          accentHover: '#c49564',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'piece-move': 'pieceMove 0.2s ease-out',
        'piece-capture': 'pieceCapture 0.15s ease-out',
        'check-pulse': 'checkPulse 1s ease-in-out infinite',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        pieceMove: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(var(--tx, 0), var(--ty, 0)) scale(1.05)' },
          '100%': { transform: 'translate(var(--tx, 0), var(--ty, 0)) scale(1)' },
        },
        pieceCapture: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.8)', opacity: '0' },
        },
        checkPulse: {
          '0%, 100%': { boxShadow: '0 0 0 2px #ff6b6b, 0 0 0 4px rgba(255, 107, 107, 0.3)' },
          '50%': { boxShadow: '0 0 0 4px #ff6b6b, 0 0 0 8px rgba(255, 107, 107, 0.5)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}