import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: "/portfolio/",
  resolve: {
    alias: {
      '@' : path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
        host: "0.0.0.0",
        port: 5174,
        strictPort: true,
        hmr: {
            clientPort: 5174
        }
    }
})
