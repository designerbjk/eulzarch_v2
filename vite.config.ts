import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'

/**
 * Strips legacy .woff fallbacks from @fontsource CSS so Vite emits only .woff2
 * font slices and cuts the font stylesheet size nearly in half.
 */
const fontsourceWoff2Only = (): Plugin => ({
  name: 'fontsource-woff2-only',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('@fontsource/ibm-plex-sans-kr') || !id.endsWith('.css')) return null
    return {
      code: code.replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g, ''),
      map: null,
    }
  },
})

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [fontsourceWoff2Only(), react()],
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
