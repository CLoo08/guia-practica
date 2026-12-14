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
