/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Your brand palette from the design brief
        primary: {
          bg: '#080A12',        // Main dark background
          secondary: '#111522', // Secondary dark background
        },
        accent: {
          orange: '#FF7518',    // Primary CTA color
          purple: '#8B3DFF',    // Secondary accent
          blue: '#16B9FF',      // Tertiary accent (neon)
        },
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],   // Headings
        body: ['Inter', 'sans-serif'],      // Body text
      },
      animation: {
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}