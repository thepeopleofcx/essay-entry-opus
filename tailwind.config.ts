import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'dark-bg': '#0A0A0A',
        'dark-bg-alt': '#0D0D0D',
        'dark-bg-warm': '#0F0D09',
        'dark-surface': '#141210',
        'gold': '#C9A55C',
        'gold-light': '#DEC07A',
        'gold-dark': '#A8824A',
        'cream': '#F5F0E8',
        'cream-muted': '#E8E0D0',
        'cream-dim': 'rgba(245,240,232,0.7)',
      },
      fontFamily: {
        'cormorant': ['Cormorant Garamond', 'Georgia', 'serif'],
        'inter': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 10vw, 9rem)', { lineHeight: '1.0' }],
        'display-lg': ['clamp(2.5rem, 7vw, 6rem)', { lineHeight: '1.05' }],
        'display-md': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1' }],
        'stat': ['clamp(4rem, 14vw, 13rem)', { lineHeight: '1.0' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '36': '9rem',
      },
      letterSpacing: {
        'widest-2': '0.25em',
        'widest-3': '0.35em',
      },
      borderColor: {
        'gold-dim': 'rgba(201, 165, 92, 0.15)',
        'gold-mid': 'rgba(201, 165, 92, 0.3)',
        'gold-bright': 'rgba(201, 165, 92, 0.6)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #DEC07A 0%, #C9A55C 40%, #B89048 70%, #DEC07A 100%)',
        'gold-radial': 'radial-gradient(ellipse at center, rgba(201,165,92,0.12) 0%, transparent 70%)',
        'dark-fade-b': 'linear-gradient(to bottom, transparent, #0A0A0A)',
        'dark-fade-t': 'linear-gradient(to top, transparent, #0A0A0A)',
      },
      animation: {
        'float': 'float 9s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'shimmer': 'shimmer 5s linear infinite',
      },
      boxShadow: {
        'gold-sm': '0 0 15px rgba(201,165,92,0.12)',
        'gold-md': '0 0 40px rgba(201,165,92,0.15), 0 0 80px rgba(201,165,92,0.06)',
        'gold-lg': '0 0 80px rgba(201,165,92,0.2), 0 0 160px rgba(201,165,92,0.08)',
        'dark-lg': '0 25px 80px rgba(0,0,0,0.6)',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in-out': 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
