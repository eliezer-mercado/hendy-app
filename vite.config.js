import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// npm run build            -> versión de producción (Vercel, con PWA)
// npm run build:artifact   -> versión de prueba para Claude (sin service worker, nombres fijos)
const artifact = process.env.VITE_ARTIFACT === '1'

export default defineConfig({
  base: artifact ? './' : '/',
  build: artifact ? { outDir: 'dist-artifact', modulePreload: false, rollupOptions: { output: { format: 'iife', entryFileNames: 'app.js', chunkFileNames: '[name].js', assetFileNames: '[name][extname]' } } } : {},
  plugins: [
    react(),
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
