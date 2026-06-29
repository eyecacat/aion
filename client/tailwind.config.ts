import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aion: {
          void:          '#000000',
          violet:        '#7B5CF5',
          'violet-dim':  '#4A3799',
          'violet-glow': 'rgba(123,92,245,0.25)',
          'violet-muted':'rgba(123,92,245,0.12)',
          aurora:        '#00E5A0',
          'aurora-dim':  'rgba(0,229,160,0.15)',
          amber:         '#F5A623',
          white:         '#F5F5F0',
          ghost:         'rgba(255,255,255,0.05)',
          'ghost-md':    'rgba(255,255,255,0.08)',
          'ghost-hover': 'rgba(255,255,255,0.10)',
          border:        'rgba(255,255,255,0.09)',
          'border-v':    'rgba(123,92,245,0.4)',
          muted:         'rgba(255,255,255,0.55)',
          hint:          'rgba(255,255,255,0.30)',
          danger:        '#FF4D4D',
          success:       '#00C076',
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        'aion':    '16px',
        'aion-lg': '24px',
        'aion-xl': '32px',
      },
      boxShadow: {
        'violet':     '0 0 32px rgba(123,92,245,0.35)',
        'violet-lg':  '0 0 64px rgba(123,92,245,0.5)',
        'aurora':     '0 0 24px rgba(0,229,160,0.3)',
        'card':       '0 8px 48px rgba(0,0,0,0.8)',
        'inset-glow': 'inset 0 0 40px rgba(123,92,245,0.1)',
      },
      backdropBlur: { 'aion': '24px', 'aion-sm': '12px' },
      animation: {
        'pulse-violet':  'pulse-violet 2.5s ease-in-out infinite',
        'pulse-aurora':  'pulse-aurora 1.8s ease-in-out infinite',
        'float':         'float 6s ease-in-out infinite',
        'orb-rotate':    'orb-rotate 12s linear infinite',
        'shimmer':       'shimmer 2s linear infinite',
        'slide-up':      'slide-up 0.4s cubic-bezier(0.16,1,0.3,1)',
        'fade-in':       'fade-in 0.3s ease-out',
        'achievement':   'achievement 0.6s cubic-bezier(0.34,1.56,0.64,1)',
      },
      keyframes: {
        'pulse-violet': {
          '0%,100%': { boxShadow: '0 0 20px rgba(123,92,245,0.3)' },
          '50%':      { boxShadow: '0 0 50px rgba(123,92,245,0.7)' },
        },
        'pulse-aurora': {
          '0%,100%': { opacity: '1' },
          '50%':      { opacity: '0.5' },
        },
        'float': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'orb-rotate': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'slide-up': {
          '0%':   { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'achievement': {
          '0%':   { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
