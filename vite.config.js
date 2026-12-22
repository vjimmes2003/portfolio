import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const isTunnel = process.env.VITE_TUNNEL === 'true'

// Vite's SPA fallback otherwise serves the portfolio metadata at /soporte.
// Keep the browser URL unchanged and deliver the support HTML for direct visits.
const supportHtml = {
  name: 'support-html',
  configureServer(server) { server.middlewares.use(rewriteSupportHtml) },
  configurePreviewServer(server) { server.middlewares.use(rewriteSupportHtml) },
}

function rewriteSupportHtml(req, _res, next) {
  if (req.url?.split('?')[0] === '/soporte') {
    req.url = req.url.replace(/^\/soporte(?=\?|$)/, '/soporte/index.html')
  }
  next()
}

export default defineConfig({
  plugins: [react(), supportHtml],
  build: {
    rollupOptions: {
      input: {
        portfolio: fileURLToPath(new URL("./index.html", import.meta.url)),
        soporte: fileURLToPath(new URL("./soporte/index.html", import.meta.url)),
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    strictPort: true,
    allowedHosts: ['vjimmes2003.uk'],
    proxy: {
      '/api': {
        target: 'http://localhost:5080',
        changeOrigin: true,
        secure: false
      }
    },
    hmr: isTunnel ? false : true // ← 🔥 la clave
  }
})
