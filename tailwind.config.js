/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {},
	  backgroundImage: {
		'wave-pattern': "url('/src/assets/images/wave-white.png')",
		'wave-pattern-dots': "url('/src/assets/images/pattern-white-dots.png')",
		'hero-pattern': "url('/src/assets/images/hero-bg.jpg')",
		'pattern-characters-red': "url('/src/assets/images/pattern-characters-red.png')",
        'character-mario': "url('/src/assets/images/character-l.png')",
        'wave-pink': "url('/src/assets/images/wave-pink.png')",
        'yellow-dots': "url('/src/assets/images/pattern-yellow-dots.png')",
	  },
	  screens:{
		'xsm': '320px',
	  }
    }
  },
  plugins: [require("tailwindcss-animate")],
}