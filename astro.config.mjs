import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://guiapractica.vercel.app',
  adapter: vercel(),
  // Astro 7 comprime el HTML quitando espacios entre texto y etiquetas en líneas
  // distintas (p. ej. "es <span>" quedaba "es<span>"). Vercel ya sirve gzip/brotli.
  compressHTML: false,
  // El CSS es pequeño (~8 KiB): incrustarlo evita una petición que bloquea el
  // renderizado y mejora el FCP/LCP en móvil.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': '/src'
      }
    }
  }
});
