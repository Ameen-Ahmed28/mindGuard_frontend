/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Calming healthcare-focused palette
        // Soft sage green - primary healing color
        primary: {
          DEFAULT: '#7CB9A8',      // Soft sage green
          50: '#F0F7F5',          // Very light sage
          100: '#E1EFE9',
          200: '#C3DFD3',
          300: '#A5CFBD',
          400: '#87BFA7',
          500: '#7CB9A8',         // Main sage
          600: '#5A9A87',         // Darker sage
          700: '#4A8A77',
          800: '#3A7A67',
          900: '#2A6A57',
        },
        // Warm lavender - secondary calming color
        secondary: {
          DEFAULT: '#B8A9C9',      // Soft lavender
          50: '#F8F6FA',
          100: '#F1EDF5',
          200: '#E3DBEB',
          300: '#D5C9E1',
          400: '#C7B7D7',
          500: '#B8A9C9',         // Main lavender
          600: '#9A8BB0',
          700: '#7C6D97',
          800: '#5E4F7E',
          900: '#403165',
        },
        // Soft cream background
        cream: {
          DEFAULT: '#FAF8F5',      // Warm cream
          50: '#FFFFFF',
          100: '#FDFCFA',
          200: '#FAF8F5',         // Main cream
          300: '#F5F2EB',
          400: '#E8E3D9',
          500: '#D4CDBF',
        },
        // Soft stone for text - darker for better readability
        stone: {
          DEFAULT: '#3D3D3D',      // Darker default text
          light: '#5C5C5C',        // Secondary text
          dark: '#2A2A2A',         // Headings
        },
        // Accent colors for feedback
        success: {
          DEFAULT: '#7CB9A8',
          light: '#A8D4C6',
          dark: '#5A9A87',
        },
        warning: {
          DEFAULT: '#E8C07D',      // Soft amber
          light: '#F2D9A8',
          dark: '#C9A45A',
        },
        error: {
          DEFAULT: '#D48B8B',      // Soft coral
          light: '#E8B8B8',
          dark: '#B86A6A',
        },
        info: {
          DEFAULT: '#8BB8D4',      // Soft sky blue
          light: '#B8D4E8',
          dark: '#6A9AB8',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'Quicksand', 'system-ui', 'sans-serif'],
        display: ['Quicksand', 'Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'breathe': 'breathe 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'gradient-calm': 'linear-gradient(135deg, #F0F7F5 0%, #F8F6FA 50%, #FAF8F5 100%)',
        'gradient-card': 'linear-gradient(180deg, #FFFFFF 0%, #FDFCFA 100%)',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 20px -2px rgba(124, 185, 168, 0.15)',
        'button': '0 4px 14px -3px rgba(124, 185, 168, 0.4)',
      },
    },
  },
  plugins: [],
}
