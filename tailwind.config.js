/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        // Couleurs primaires Koora Digital
        orange: {
          DEFAULT: "#F59E0B",
          light: "#FACC15",
          dark: "#D97706",
        },
        petrol: {
          DEFAULT: "#083D4A",
          light: "#0A4F5E",
          lighter: "#0E6B80",
        },
        // Couleurs secondaires
        "kd-blue": "#0EA5E9",
        "kd-green": "#22C55E",
        "kd-red": "#EF4444",
        "kd-yellow": "#FACC15",
        // Neutres
        "kd-black": "#111827",
        "kd-gray": "#6B7280",
        // Surfaces dark
        "dark-bg": "#071E27",
        "dark-surface": "#083D4A",
        "dark-card": "#0A2E3A",
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #083D4A 0%, #0A4F5E 50%, #0EA5E9 100%)',
        'gradient-cta': 'linear-gradient(to right, #F59E0B, #FACC15)',
        'gradient-accent': 'linear-gradient(to right, #F59E0B, #EF4444)',
        'gradient-blue': 'linear-gradient(to right, #0EA5E9, #00BCD4)',
        'gradient-dark': 'linear-gradient(135deg, #071E27 0%, #083D4A 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'orange': '0 0 20px rgba(245,158,11,0.3)',
        'orange-lg': '0 0 40px rgba(245,158,11,0.25)',
        'petrol': '0 0 20px rgba(8,61,74,0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.08)',
        'card-dark': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.15)',
        'card-hover-dark': '0 12px 48px rgba(0,0,0,0.5)',
        'inner-orange': 'inset 0 1px 0 rgba(245,158,11,0.2)',
      },
      borderRadius: {
        "sm": "6px",
        "DEFAULT": "12px",
        "lg": "16px",
        "xl": "24px",
        "2xl": "32px",
        "full": "9999px",
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'gradient-shift': 'gradientShift 4s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(32px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '60%': { transform: 'scale(1.03)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
