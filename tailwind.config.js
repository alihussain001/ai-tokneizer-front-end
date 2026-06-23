/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        openai: {
          bg: '#101214',
          card: '#1e2022',
          border: '#2d3135',
          text: '#e3e3e3',
          muted: '#8e8e93',
          green: '#10a37f',
          greenHover: '#1a7f64',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
