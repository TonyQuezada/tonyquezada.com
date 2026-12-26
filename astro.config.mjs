// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  site: 'https://tonyquezada.com',
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Astro targets 'esnext' by default, which strips the
      // -webkit-backdrop-filter prefix that Safari 17 and older need for the
      // nav blur. These are Vite's default browser targets.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
})
