/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'a1-bg':       '#f5f4f1',
        'a1-card':     '#ffffff',
        'a1-dark':     '#1c1e22',
        'a1-green':    '#2d6a4f',
        'a1-ink':      '#1a1a1a',
        'a1-body':     '#3d3a36',
        'a1-muted':    '#6b6560',
        'a1-muted2':   '#9e9890',
        'a1-line':     '#e8e6e1',
        'a1-positive': '#2d6a4f',
        'a1-negative': '#c0392b',
        'a1-warning':  '#b7791f'
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif"', 'Georgia', 'serif']
      },
      letterSpacing: {
        label: '0.08em'
      },
      borderRadius: {
        a1: '12px'
      },
      maxWidth: {
        page: '1120px',
        prose: '720px'
      }
    }
  },
  plugins: []
};
