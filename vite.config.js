import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js'
  },
  server: {
    port: 6173,
    strictPort: true,
    host: true,
    origin: "http://0.0.0.0:5173",
  },

})
