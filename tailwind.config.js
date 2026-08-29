/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Source Sans 3"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          50: '#f5f4f1',
          100: '#e9e6df',
          200: '#d4cec2',
          300: '#b3a996',
          400: '#8d8170',
          500: '#6f6455',
          600: '#584f43',
          700: '#453e35',
          800: '#332e28',
          900: '#211d19',
          950: '#151210',
        },
        moss: {
          50: '#f2f6ee',
          100: '#e1eada',
          200: '#c4d7b7',
          300: '#a0bd8c',
          400: '#7c9f66',
          500: '#5f8449',
          600: '#4a6838',
          700: '#3b5230',
          800: '#31432b',
          900: '#293825',
        },
        clay: {
          50: '#fbf2ea',
          100: '#f5e0cb',
          200: '#eabf98',
          300: '#dd9860',
          400: '#d17b3c',
          500: '#c2632a',
          600: '#a24d22',
          700: '#803c1f',
          800: '#68321e',
          900: '#582c1d',
        },
      },
      boxShadow: {
        paper: '0 1px 2px rgba(21,18,16,0.06), 0 8px 24px -8px rgba(21,18,16,0.12)',
        lift: '0 20px 50px -20px rgba(21,18,16,0.35)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.5s ease-out both',
        shimmer: 'shimmer 2.2s linear infinite',
      },
    },
  },
  plugins: [],
}
