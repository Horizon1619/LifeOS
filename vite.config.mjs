import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: resolve(root, 'www'),
  base: './',
  build: {
    outDir: resolve(root, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'www/index.html'),
        hostelkhata: resolve(root, 'www/hostelkhata/index.html'),
        calories: resolve(root, 'www/calories/index.html')
      }
    }
  }
});
