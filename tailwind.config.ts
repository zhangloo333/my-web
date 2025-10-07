import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#2981E3',
          purple: '#8033CC',
        },
        background: {
          light: '#FFFFFF',
          dark: '#17171B',
        },
        text: {
          primary: '#1C1C1C',
          secondary: '#666666',
        },
        border: '#E5E5E5',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
        '48': '48px',
        '64': '64px',
        '96': '96px',
        '128': '128px',
      },
      boxShadow: {
        'nav': '0 2px 8px rgba(0,0,0,0.1)',
        'button': '0 4px 12px rgba(41, 129, 227, 0.3)',
      },
    },
  },
  plugins: [],
}
export default config
