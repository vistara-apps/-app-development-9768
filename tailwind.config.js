/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0 0% 95%)',
        text: 'hsl(220 10% 15%)',
        muted: 'hsl(220 10% 40%)',
        accent: 'hsl(250 60% 50%)',
        primary: 'hsl(220 20% 10%)',
        surface: 'hsl(0 0% 100%)',
        gradient: {
          from: 'hsl(250 60% 50%)',
          to: 'hsl(280 60% 60%)'
        }
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px'
      },
      spacing: {
        'lg': '16px',
        'md': '8px', 
        'sm': '4px',
        'xl': '24px'
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 10%, 10%, 0.12), 0 2px 0 hsla(220, 10%, 10%, 0.04)'
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22, 1, 0.36, 1)',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        pulseGlow: {
          '0%': { boxShadow: '0 0 20px hsla(250, 60%, 50%, 0.3)' },
          '100%': { boxShadow: '0 0 40px hsla(250, 60%, 50%, 0.6)' }
        }
      }
    },
  },
  plugins: [],
}