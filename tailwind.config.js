/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['Courier New', 'monospace'],
      },
      colors: {
        // Primary brand colors
        'primary':       '#6C63FF',
        'primary-light': '#8B84FF',
        'primary-dark':  '#5046E5',
        'secondary':     '#00D4FF',
        // Accent colors
        'accent-red':    '#FF6B6B',
        'accent-green':  '#00FF94',
        'accent-gold':   '#FFD700',
        'accent-pink':   '#F953C6',
        'accent-orange': '#FF9F43',
        // Background scale — avoid "dark" keyword
        'bg-base':   '#050714',
        'bg-mid':    '#0A0E21',
        'bg-card':   '#0D1127',
        'bg-card2':  '#111630',
      },
      boxShadow: {
        'glow-primary': '0 0 40px rgba(108, 99, 255, 0.3)',
        'glow-cyan':    '0 0 40px rgba(0, 212, 255, 0.2)',
        'glow-green':   '0 0 20px rgba(0, 255, 148, 0.4)',
        'card':         '0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 6px rgba(0,255,148,0.5)' },
          '50%':       { boxShadow: '0 0 18px rgba(0,255,148,0.9)' },
        },
        'spin-cw': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'spin-ccw': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(-360deg)' },
        },
        'progress-fill': {
          from: { width: '0%' },
          to:   { width: '100%' },
        },
        'preloader-exit': {
          to: { opacity: '0', pointerEvents: 'none' },
        },
        'scroll-dot': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%':      { transform: 'translateY(8px)', opacity: '0.3' },
        },
      },
      animation: {
        'float':          'float 6s ease-in-out infinite',
        'float-d1':       'float 6s ease-in-out 1.5s infinite',
        'float-d2':       'float 6s ease-in-out 3s infinite',
        'pulse-green':    'pulse-green 2s ease-in-out infinite',
        'spin-cw-fast':   'spin-cw 1.5s linear infinite',
        'spin-cw-med':    'spin-cw 1s linear infinite',
        'spin-ccw':       'spin-ccw 2s linear infinite',
        'progress-fill':  'progress-fill 1.8s ease forwards',
        'preloader-exit': 'preloader-exit 0.5s ease 1.9s forwards',
        'scroll-dot':     'scroll-dot 1.5s ease infinite',
      },
    },
  },
  plugins: [],
}
