// Faqat public/app/ bundlelarini yaratadi; mavjud statik resurslarga tegmaydi.
import { defineConfig } from 'vite';
export default defineConfig({
  publicDir: false,
  oxc: { jsx: { runtime: 'automatic' } },
  base: '/app/',
  build: {
    outDir: 'public/app',
    manifest: true,
    // Ochiq sahifalarning oldingi hashli chunk havolalari builddan keyin ham ishlaydi.
    emptyOutDir: false,
    sourcemap: false,
    rollupOptions: {
      input: { main: 'frontend/main.jsx', styles: 'public/css/styles.css' },
      output: {
        entryFileNames: 'main.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (asset) =>
          asset.names?.includes('styles.css') ? 'styles.css' : 'assets/[name]-[hash][extname]',
      },
    },
  },
});
