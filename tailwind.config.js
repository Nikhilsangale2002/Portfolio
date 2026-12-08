/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        // the hello intro keeps Archivo
        display: ['Archivo', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        fg2: 'var(--fg2)',
        mute: 'var(--mute)',
        line: 'var(--line)',
        line2: 'var(--line2)',
        card: 'var(--card)',
        field: 'var(--field)',
        inv: 'var(--inv)',
        pill: 'var(--pill)',
      },
    },
  },
}
