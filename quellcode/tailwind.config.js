/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F6F2',
        sand: '#EFEEE8',
        ink: '#171717',
        mute: '#77766F',
        // darker variant of mute for small text (AA contrast on paper)
        'mute-ink': '#62615B',
        olive: '#A4B879',
        'olive-deep': '#5E6E3A',
        line: '#E3E1DA',
      },
      fontFamily: {
        display: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      maxWidth: { site: '88rem' },
      keyframes: { ticker: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } } },
      transitionTimingFunction: { soft: 'cubic-bezier(.22,.61,.36,1)' },
    },
  },
  plugins: [],
}
