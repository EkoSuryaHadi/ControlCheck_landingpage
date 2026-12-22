import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        signal: '#ffc700', // behind plan, selected, call to action
        mute: '#3d3d3d', // secondary text
        rule: '#c9c9c9', // hairlines
        wash: '#ededed', // quiet section background
        forecast: '#d4d4d4',
      },
    },
  },
  plugins: [],
}
export default config
