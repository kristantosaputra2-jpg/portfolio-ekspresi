import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  // Hasil build masuk ke folder docs/ supaya GitHub Pages bisa langsung menampilkannya
  build: { outDir: 'docs', emptyOutDir: true },
});
