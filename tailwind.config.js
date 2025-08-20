/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'web3-blue': '#0066FF',
        'web3-purple': '#6366F1',
        'web3-cyan': '#06B6D4',
        'web3-green': '#10B981',
        'web3-orange': '#F59E0B',
        'dark-bg': '#0A0B0F',
        'dark-card': '#1A1B23',
        'dark-border': '#2D2E3F',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #0066FF, 0 0 10px #0066FF, 0 0 15px #0066FF' },
          '100%': { boxShadow: '0 0 10px #0066FF, 0 0 20px #0066FF, 0 0 30px #0066FF' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'web3-gradient': 'linear-gradient(135deg, #0066FF 0%, #6366F1 50%, #06B6D4 100%)',
      },
    },
  },
  plugins: [],
} 