/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html'
  ],
  theme: {
    extend: {
      colors: {
        rwh: {
          implemented: '#0c9151',
          feasible: '#e6b800',
          needed: '#d93025'
        }
      },
      boxShadow: {
        card: '0 8px 30px -10px rgba(32,97,147,0.18)'
      },
      fontFamily: {
        sans: [ 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif' ]
      }
    }
  },
  plugins: []
};
