import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://tesisguia.vercel.app', 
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