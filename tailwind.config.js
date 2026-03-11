/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/content/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        night: '#111111',
        charcoal: '#1D1B18',
        stone: '#EDE7DE',
        ivory: '#F6F1E9',
        sand: '#D6C8B3',
        gold: '#A98D63',
        pearl: '#FBF8F2',
        ember: '#2A2420'
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(162deg, rgba(13, 12, 11, 0.68), rgba(19, 17, 15, 0.9))'
      },
      boxShadow: {
        glow: '0 24px 80px rgba(0, 0, 0, 0.28)',
        float: '0 30px 70px rgba(21, 18, 14, 0.14)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        revealUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        floaty: 'floaty 8s ease-in-out infinite',
        revealUp: 'revealUp 700ms ease forwards'
      }
    }
  },
  plugins: []
};
