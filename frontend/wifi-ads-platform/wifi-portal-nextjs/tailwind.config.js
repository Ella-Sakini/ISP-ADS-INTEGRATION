/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0b1f2a',
          teal: '#0f3d3e',
          accent: '#1fb6a3',
          green: '#16a34a',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0b1f2a 0%, #123a3f 55%, #14514f 100%)',
      },
    },
  },
  plugins: [],
};
