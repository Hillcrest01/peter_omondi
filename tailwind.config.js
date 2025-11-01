/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',    // Violet as primary
        accent: '#0EA5E9',     // Sky Blue as accent
        background: '#F8FAFC', // Light background
        surface: '#FFFFFF',    // Card surfaces
        charcoal: '#1E293B',   // Text color
        gradientFrom: '#8B5CF6', // Gradient start
        gradientTo: '#06B6D4',   // Gradient end
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'typewriter': 'typewriter 2s steps(11) forwards',
        'fadeIn': 'fadeIn 0.5s ease-in forwards',
        'gradient': 'gradient 3s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        typewriter: {
          from: { width: '0' },
          to: { width: '100%' }
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}