import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import devTranslateApi from './scripts/dev-translate-api.mjs'
import devContactApi from './scripts/dev-contact-api.mjs'
import devDownloadApi from './scripts/dev-download-api.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devTranslateApi(import.meta.dirname), devContactApi(import.meta.dirname), devDownloadApi(import.meta.dirname)],
})
