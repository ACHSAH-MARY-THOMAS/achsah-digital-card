import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vercel provides the project's production domain at build time, so the first
// deployment already has the right QR code. VITE_PUBLIC_CARD_URL overrides it.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
if (!process.env.VITE_PUBLIC_CARD_URL && vercelDomain) {
  process.env.VITE_PUBLIC_CARD_URL = `https://${vercelDomain}/`
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
