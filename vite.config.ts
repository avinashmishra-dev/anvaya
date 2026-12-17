import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages serves this project from /anvaya/ rather than the domain root.
  base: '/anvaya/',
  plugins: [react(), tailwindcss()],
})
