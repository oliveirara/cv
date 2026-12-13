import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const here = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/cv/',
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(here, 'src/index.html'),
        research: resolve(here, 'src/research/index.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
