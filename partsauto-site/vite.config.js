import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

// Кладёт данные SEO-страниц в dist: их читает Express, чтобы отдавать роботам готовые title/description/текст
const emitSeoPages = () => ({
  name: 'emit-seo-pages',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'seo-pages.json',
      source: fs.readFileSync('src/seo/pages.json', 'utf8'),
    })
  },
})

export default defineConfig({
  plugins: [react(), emitSeoPages()],
  
  server: {
    host: '0.0.0.0',
    port: 5176,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
  },
})