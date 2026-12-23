/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e8f6fc',
          100: '#cdecf8',
          500: '#1a97cb',
          600: '#1a97cb',
          700: '#147aa5',
          800: '#0f5e80',
          900: '#0a4159',
        },
        accent: {
          300: '#dc93c4',
          500: '#97326c',
          600: '#7b2757',
        },
        highlight: {
          400: '#ecf064',
        },
        ink: {
          900: '#000000',
          700: '#2d3139',
          500: '#5a606d',
          300: '#9ca3af',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
