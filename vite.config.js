import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

// hendy.lat/pt: la misma app con la vista previa en portugués (WhatsApp arma la tarjeta leyendo estas etiquetas).
const PT = [
  ['<html lang="es">', '<html lang="pt-BR">'],
  ['Hendy: cuánto podés gastar hoy, en qué se va tu plata y cuándo terminás de pagar tus deudas.', 'Hendy: quanto você pode gastar hoje, para onde vai seu dinheiro e quando você termina de pagar suas dívidas.'],
  ['Hendy: tu coach financiero con IA', 'Hendy: seu coach financeiro com IA'],
  ['Sabé cuánto podés gastar hoy y ordená tus gastos, deudas y metas con Tataí. Gratis.', 'Saiba quanto você pode gastar hoje e organize seus gastos, dívidas e metas com o Tataí. Grátis.'],
  ['https://hendy.lat/og-tatai.jpg', 'https://hendy.lat/og-tatai-pt.jpg'],
  ['content="https://hendy.lat/"', 'content="https://hendy.lat/pt"'],
]
const paginaPt = () => ({
  name: 'pagina-pt', apply: 'build', enforce: 'post',
  closeBundle() {
    let h = readFileSync('dist/index.html', 'utf8')
    for (const [a, b] of PT) { if (!h.includes(a)) throw new Error('Falta en index.html: ' + a); h = h.replace(a, b) }
    mkdirSync('dist/pt', { recursive: true }); writeFileSync('dist/pt/index.html', h)
  },
})

// npm run build            -> versión de producción (Vercel, con PWA)
// npm run build:artifact   -> versión de prueba para Claude (sin service worker, nombres fijos)
const artifact = process.env.VITE_ARTIFACT === '1'

export default defineConfig({
  base: artifact ? './' : '/',
  build: artifact ? { outDir: 'dist-artifact', modulePreload: false, rollupOptions: { output: { format: 'iife', entryFileNames: 'app.js', chunkFileNames: '[name].js', assetFileNames: '[name][extname]' } } } : {},
  plugins: [
    react(),
    !artifact && paginaPt(),
    !artifact && VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Hendy: dejá de estarlo',
        short_name: 'Hendy',
        description: 'Cuánto podés gastar hoy, en qué se va tu plata y cuándo terminás de pagar tus deudas.',
        theme_color: '#0e0e0e',
        background_color: '#0e0e0e',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icon-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        globIgnores: ['codigos.html'],
        navigateFallbackDenylist: [/^\/api\//, /^\/codigos/],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          },
          {
            urlPattern: /^https:\/\/[a-z]+\.supabase\.co\/.*/i,
            handler: 'NetworkOnly'
          }
        ]
      }
    })
  ]
})
