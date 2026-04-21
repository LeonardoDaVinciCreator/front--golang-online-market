import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,  // разрешает доступ извне контейнера
    proxy: {
      '/api': {  // все запросы /api/* -> бэкенд
        target: 'http://host.docker.internal:8081',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '')  // убирает /api если бэк не ожидает
      }
    }
  }
})