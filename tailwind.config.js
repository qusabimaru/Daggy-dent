/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream:   '#F7F4EF',   // warm page background
        'cream-2': '#EDE9E1', // slightly deeper surface
        'cream-3': '#E2DDD4', // borders, dividers
        dark:    '#1C1C1A',   // near-black text
        'dark-2': '#4A4845',  // secondary text
        'dark-3': '#8A8784',  // muted text
        'dark-4': '#B8B5B1',  // placeholder
        accent:  '#2B6B5E',   // deep teal-green (own identity vs Kuindzhi)
        'accent-2': '#1F5047',// hover
        'accent-bg': '#EAF2F0',// tint
        'accent-line': '#C0D9D4',
        gold:    '#C4A35A',   // warm gold accent for premium feel
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero':  ['clamp(2.6rem, 6vw, 5rem)',    { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'h1':    ['clamp(2rem, 4.5vw, 3.5rem)',   { lineHeight: '1.1',  letterSpacing: '-0.018em' }],
        'h2':    ['clamp(1.6rem, 3vw, 2.4rem)',   { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'h3':    ['clamp(1.15rem, 1.8vw, 1.5rem)',{ lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      maxWidth: { site: '1320px' },
      boxShadow: {
        'card':  '0 1px 3px rgba(28,28,26,.04), 0 4px 16px rgba(28,28,26,.06)',
        'lift':  '0 4px 8px rgba(28,28,26,.05), 0 12px 32px rgba(28,28,26,.09)',
        'modal': '0 20px 60px rgba(28,28,26,.18)',
      },
      animation: {
        'fade-up': 'fadeUp .55s cubic-bezier(.16,1,.3,1) both',
        'fade-in': 'fadeIn .4s ease both',
      },
      keyframes: {
        fadeUp:  { from: { opacity: 0, transform: 'translateY(18px)' }, to: { opacity: 1, transform: 'none' } },
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
      },
    },
  },
  plugins: [],
}
