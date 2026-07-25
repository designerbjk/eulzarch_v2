import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@public': resolve(__dirname, './public')
    }
  },
  publicDir: isSsrBuild ? false : 'public',
  build: isSsrBuild
    ? {
        outDir: '.prerender-dist',
        emptyOutDir: true,
        ssr: 'src/entry-server.tsx',
        rollupOptions: {
          output: {
            entryFileNames: 'entry-server.js',
          },
        },
      }
    : {
        rollupOptions: {
          input: {
            index: resolve(__dirname, 'index.html'),
            spa: resolve(__dirname, 'spa.html'),
          },
        },
      },
}))
