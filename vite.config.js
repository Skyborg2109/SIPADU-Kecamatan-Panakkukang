import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site: https://<user>.github.io/SIPADU-Kecamatan-Panakkukang/
  // Harus sama dengan nama repo agar aset (assets/, favicon) tidak 404.
  base: '/SIPADU-Kecamatan-Panakkukang/',
})
