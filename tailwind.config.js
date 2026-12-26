/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#020208',
          900: '#050511',
          850: '#09091c',
          800: '#0e0e26',
        },
        neon: {
          violet: '#8b5cf6',
          purple: '#a855f7',
          blue: '#3b82f6',
          electric: '#60a5fa',
          periwinkle: '#818cf8',
          indigo: '#6366f1',
          cyan: '#38bdf8',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(139, 92, 246, 0.35)',
        'glow-blue': '0 0 36px rgba(59, 130, 246, 0.35)',
        'glow-soft': '0 0 60px rgba(99, 102, 241, 0.22)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
