import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#f3ede0',
        bg2: '#ece4d2',
        fg: '#19140d',
        accent: '#d96b2c',
        accent2: '#b85528',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        brand: '0 1px 3px rgba(25,20,13,.06), 0 1px 2px rgba(25,20,13,.04)',
        'brand-md': '0 4px 16px rgba(25,20,13,.09), 0 1px 4px rgba(25,20,13,.05)',
        'brand-lg': '0 8px 32px rgba(25,20,13,.11), 0 2px 8px rgba(25,20,13,.06)',
      },
      borderRadius: {
        card: '18px',
        chip: '9999px',
      },
    },
  },
  plugins: [],
}

export default config
