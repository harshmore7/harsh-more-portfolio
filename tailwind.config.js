/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core palette
        'void':       '#080c10',
        'abyss':      '#0d1117',
        'surface':    '#161b22',
        'panel':      '#1c2333',
        'border':     '#30363d',
        'muted':      '#8b949e',
        'soft':       '#c9d1d9',
        'bright':     '#e6edf3',
        // Accent — neon emerald
        'em':         '#00ff88',
        'em-dim':     '#00cc6a',
        'em-glow':    'rgba(0,255,136,0.15)',
        // Accent — electric blue
        'eb':         '#38bdf8',
        'eb-dim':     '#0ea5e9',
        'eb-glow':    'rgba(56,189,248,0.15)',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid': "linear-gradient(rgba(48,54,61,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(48,54,61,0.35) 1px, transparent 1px)",
        'hero-gradient': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,255,136,0.12), transparent)',
        'glow-em': 'radial-gradient(circle, rgba(0,255,136,0.15) 0%, transparent 70%)',
        'glow-eb': 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'em':      '0 0 20px rgba(0,255,136,0.3), 0 0 60px rgba(0,255,136,0.1)',
        'em-sm':   '0 0 8px rgba(0,255,136,0.4)',
        'eb':      '0 0 20px rgba(56,189,248,0.3), 0 0 60px rgba(56,189,248,0.1)',
        'card':    '0 4px 24px rgba(0,0,0,0.4)',
        'glass':   '0 8px 32px rgba(0,0,0,0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':      'float 6s ease-in-out infinite',
        'scan':       'scan 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        scan: {
          '0%':   { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
      },
    },
  },
  plugins: [],
}
