/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream:     '#F4F8F7',   // light teal-tinted base
        'cream-2': '#EBF2F0',   // slightly deeper surface
        'cream-3': '#D6E6E2',   // borders, dividers
        dark:      '#0F1F1C',   // near-black with green tint
        'dark-2':  '#2E4A45',   // secondary text
        'dark-3':  '#6B8C87',   // muted text
        'dark-4':  '#A8C0BC',   // placeholder
        accent:    '#2B6B5E',   // deep teal-green
        'accent-2':'#1F5047',   // hover
        'accent-bg':'#D6EDE9',  // tint
        'accent-line':'#A8D4CE',
        gold:      '#C4A35A',   // warm gold accent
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
