/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1B2A4A',
        amber: '#D98E2E',
        paper: '#F9F9F8',
        ink: '#111111'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial'],
        serif: ['Playfair Display', 'Georgia', 'serif']
      },
      borderRadius: {
        none: '0'
      }
    }
  },
  plugins: []
};
