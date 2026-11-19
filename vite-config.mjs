// Faqat public/app/ bundlelarini yaratadi; mavjud statik resurslarga tegmaydi.
import { defineConfig } from 'vite';
export default defineConfig({
  publicDir: false,
  oxc: { jsx: { runtime: 'automatic' } },
  base: '/app/',
  build: {
    outDir: 'public/app',
    manifest: true,
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: 'frontend/main.jsx',
      output: {
        entryFileNames: 'main.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
