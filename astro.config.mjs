import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { pluginPasos } from './src/utils/plugin-pasos.mjs';
import { facultades } from './src/data/facultades.js';

export default defineConfig({
  site: 'https://guiapractica.vercel.app',
  adapter: vercel(),
  // Astro 7 comprime el HTML quitando espacios entre texto y etiquetas en líneas
  // distintas (p. ej. "es <span>" quedaba "es<span>"). Vercel ya sirve gzip/brotli.
  compressHTML: false,
  // El CSS es pequeño (~8 KiB): incrustarlo evita una petición que bloquea el
  // renderizado y mejora el FCP/LCP en móvil.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap(), mdx()],
  // La página de Ejemplos pasó a llamarse Anteproyecto: los enlaces viejos
  // (/ejemplos y /facultad/<slug>/ejemplos) siguen funcionando.
  redirects: Object.fromEntries(
    facultades.map((f) => [`${f.basePath}/ejemplos`, `${f.basePath}/anteproyecto`]),
  ),
  markdown: {
    // Los pasos de cada facultad están en MDX (src/content/pasos). pluginPasos
    // los numera y arma la lista del índice.
    // - Sin puntuación tipográfica, que cambiaría las comillas rectas de las
    //   pulgadas (1½") por curvas.
    // - Sin GFM, que convierte los correos sueltos en enlaces mailto: (Sätteri no
    //   permite apagar solo eso). GFM añade tablas, notas al pie, tachado y
    //   casillas: si algún paso las necesita, se puede volver a activar.
    processor: satteri({
      mdastPlugins: [pluginPasos],
      features: { smartPunctuation: false, gfm: false },
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': '/src'
      }
    }
  }
});
