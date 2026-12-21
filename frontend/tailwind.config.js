/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surge: {
          red: '#E91D27',
          crimson: '#C81822',
          burgundy: '#680D11',
          black: '#000000',
          carbon: '#171717',
          ink: '#090404',
          gray: '#747474',
          muted: '#A2A2A2',
          silver: '#C6C6C6',
          border: '#E4E4E4',
          surface: '#F4F4F4',
          light: '#FAFAFA',
          white: '#FFFFFF',
          // Back-compat aliases mapped to Surge Global official brand tokens
          orange: '#E91D27',
          bright: '#C81822',
          gold: '#E91D27',
          charcoal: '#171717'
        }
      },
      fontFamily: {
        display: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif']
      },
      transitionTimingFunction: {
        'surge-spring': 'cubic-bezier(0.3, 1.3, 0.5, 1)',
        'surge-editorial': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'surge-smooth': 'cubic-bezier(0.77, 0, 0.175, 1)'
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -12px, 0) rotate(1.5deg)' }
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, 10px, 0) rotate(-1.5deg)' }
        },
        pageEnter: {
          '0%': { opacity: '0', transform: 'translate3d(0, 14px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' }
        },
        orbitSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        orbitSpinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' }
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' }
        },
        heroWaveDrift: {
          '0%, 100%': { transform: 'scale(1.04) translate3d(0, 0, 0)' },
          '50%': { transform: 'scale(1.1) translate3d(-1.5%, -1%, 0)' }
        },
        slideUpFade: {
          '0%': { opacity: '0', transform: 'translate3d(0, 20px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' }
        }
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'page-enter': 'pageEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        'orbit-spin': 'orbitSpin 1.1s linear infinite',
        'orbit-slow': 'orbitSpin 26s linear infinite',
        'orbit-slow-reverse': 'orbitSpinReverse 32s linear infinite',
        'gradient-shift': 'gradientShift 6s ease infinite',
        'pulse-glow': 'pulseGlow 4.5s ease-in-out infinite',
        'hero-wave': 'heroWaveDrift 16s ease-in-out infinite',
        'slide-up-fade': 'slideUpFade 0.65s cubic-bezier(0.22, 1, 0.36, 1) both'
      }
    }
  },
  plugins: []
};
