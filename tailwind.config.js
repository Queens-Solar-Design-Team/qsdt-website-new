module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'ui-serif', 'Georgia', 'serif'],
        raleway: ['var(--font-raleway)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'Raleway', 'sans-serif'],
      },
      colors: {
          // Navy and Gold Colors
        'navy': '#17253B',
        'dark-navy': '#101B2C',
        'light-navy': '#243B5A',
        'gold': '#F4C542',
        'light-gold': '#FFF8DF',
        'off-white': '#F3F5F8',
        // Redesign palette (docs/design-direction.md): ink + one gold accent + light surfaces
        'ink': '#1b1d1a',
        'gold': '#f2b705',
        'stone': '#f4f2ee',
        'queens-red': '#a6192e',
        'queens-blue': '#00205b',
        'queens-gold': '#ffd100',
        // Solar & Sustainability Theme Colors
        'solar-green': '#166534',      // Deep forest green
        'solar-dark-green': '#14532d',  // Darker forest green for depth
        'solar-light-green': '#4ade80', // Muted light green for accents
        'solar-yellow': '#fbbf24',      // Solar panel yellow/gold
        'solar-orange': '#f97316',      // Sunset/solar warmth
        'earth-green': '#15803d',       // Earthy green
        'sustainability': '#166534',    // Sustainability green
      },
    },
  },
  plugins: [],
}

