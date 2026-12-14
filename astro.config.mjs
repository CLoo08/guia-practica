import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://tesisguia.vercel.app',
  adapter: vercel(),
  integrations: [tailwind(), sitemap(), mdx()],
  service: {
    entrypoint: 'astro/assets/services/sharp'
  },
  vite: {
    resolve: {
      alias: {
        '@': '/src'
      }
    }
  }
});