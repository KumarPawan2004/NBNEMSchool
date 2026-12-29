/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        school: {
          primary: '#1D4ED8',
          'primary-hover': '#1E40AF',
          'primary-soft': '#EFF6FF',
          heading: '#0F172A',
          body: '#334155',
          muted: '#64748B',
          surface: '#F8FAFC',
          border: '#E2E8F0',
          white: '#FFFFFF',
          footer: '#0F172A',
          'footer-muted': '#CBD5E1',
          error: '#DC2626',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        heading: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        semibold: '600',
        bold: '700',
      },
    },
  },
  plugins: [],
}
