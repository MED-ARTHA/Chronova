/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury watch brand palette
        'luxury-black': '#0a0a0a',
        'luxury-charcoal': '#1a1a1a',
        'luxury-graphite': '#2d2d2d',
        'luxury-white': '#ffffff',
        'luxury-light-gray': '#e8e8e8',
        'luxury-platinum': '#f5f5f5',
        'luxury-gold': '#d4af37',
        'luxury-rose-gold': '#f4a460',
        'luxury-blue': '#001f3f',
      },
      fontFamily: {
        'luxury': ['Poppins', 'sans-serif'],
        'heading': ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'luxury': '0 20px 50px rgba(212, 175, 55, 0.15)',
        'luxury-lg': '0 30px 80px rgba(0, 0, 0, 0.4)',
        'inner-luxury': 'inset 0 2px 4px rgba(255, 255, 255, 0.1)',
      },
      backdropBlur: {
        'luxury': '12px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 175, 55, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(212, 175, 55, 0)' },
        },
      },
    },
  },
  plugins: [],
}
