/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        mist: '#eef4ff',
        cloud: '#f8fafc',
        accent: '#0f766e',
        coral: '#f97316',
        steel: '#64748b',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 45px -25px rgba(15, 23, 42, 0.25)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top left, rgba(15, 118, 110, 0.22), transparent 35%), radial-gradient(circle at right, rgba(249, 115, 22, 0.18), transparent 22%), linear-gradient(135deg, #f8fafc 0%, #eef4ff 48%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
}
