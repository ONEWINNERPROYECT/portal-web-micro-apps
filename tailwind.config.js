/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'base-100': '#050014',
        'base-200': '#0A0520',
        'base-300': '#150D30',
        'base-content': '#E8E0FF',
        primary: '#7C3AED',
        'primary-content': '#FFFFFF',
        'accent-warm': '#F97316',
        'accent-pink': '#EC4899',
        'accent-blue': '#38BDF8',
      },
    },
  },
  plugins: [],
}
