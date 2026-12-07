import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
      '@public': resolve(import.meta.dirname, './public')
    }
  },
  publicDir: isSsrBuild ? false : 'public',
  build: isSsrBuild
    ? {
        outDir: '.prerender-dist',
        emptyOutDir: true,
        ssr: 'src/entry-server.tsx',
        rolldownOptions: {
          output: {
            entryFileNames: 'entry-server.js',
          },
        },
      }
    : {
        rolldownOptions: {
          input: {
            index: resolve(import.meta.dirname, 'index.html'),
            spa: resolve(import.meta.dirname, 'spa.html'),
          },
        },
      },
}))
