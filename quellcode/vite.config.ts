import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Normal build (dist/) = static site for GitHub Pages.
// SINGLE=1 build (dist-single/) = one self-contained HTML file for previews.
const single = process.env.SINGLE === '1'

export default defineConfig({
  base: './',
  plugins: [react(), ...(single ? [viteSingleFile()] : [])],
  build: single ? { assetsInlineLimit: 100_000_000 } : { assetsInlineLimit: 0 },
})
