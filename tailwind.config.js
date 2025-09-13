/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220 20% 98%)',
        'accent': 'hsl(160 70% 50%)',
        'primary': 'hsl(210 70% 50%)',
        'surface': 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 10% 15%)',
        'text-secondary': 'hsl(220 10% 35%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 2px 10px hsla(210, 10%, 15%, 0.1)',
        'modal': '0 10px 20px hsla(210, 10%, 15%, 0.15)',
      },
    },
  },
  plugins: [],
}