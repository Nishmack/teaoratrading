import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Project site: https://nishmack.github.io/teaoratrading/
  base: command === 'build' ? '/teaoratrading/' : '/',
  plugins: [react(), tailwindcss()],
}))
