import { defineConfig } from 'vite';
// VITE_BASE=/ico-onchain-portal/ no GitHub Pages (project site).
// Localmente o padrão './' funciona em qualquer caminho (npm run dev / preview).
export default defineConfig({
  base: process.env.VITE_BASE || './',
  build: { outDir: '../public-site', emptyOutDir: true, chunkSizeWarningLimit: 600 },
});
