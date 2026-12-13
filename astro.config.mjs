import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL pública do site: usada para gerar canonical, Open Graph e sitemap.
  site: 'https://informant.com.br',
  // Remove espaços em branco desnecessários do HTML gerado.
  compressHTML: true,
  experimental: {
    // Inlina CSS pequeno no <head>, eliminando requisições bloqueantes de render.
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      // O CSS do site (~6 KB) fica abaixo deste limite e é inlinado.
      assetsInlineLimit: 8192,
    },
  },
});
