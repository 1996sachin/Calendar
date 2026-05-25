export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: { 50: '#ecfdf5', 600: '#059669', 700: '#047857' },
        accent: { 500: '#e11d48', 600: '#be123c' }
      }
    }
  },
  plugins: []
};
