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
          blue: '#2563EB',
          'blue-hover': '#1D4ED8',
          'blue-light': '#EFF6FF',
          'indigo-light': '#E0E7FF',
          heading: '#111827',
          body: '#374151',
          secondary: '#6B7280',
          bgLight: '#F9FAFB',
          border: '#E5E7EB',
          footer: '#111827',
          'footer-muted': '#D1D5DB',
        }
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
      boxShadow: {
        'soft-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'soft': '0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        'soft-md': '0 4px 6px -1px rgba(0, 0, 0, 0.07)',
        'soft-lg': '0 8px 12px -2px rgba(0, 0, 0, 0.07)',
      }
    },
  },
  plugins: [],
}
