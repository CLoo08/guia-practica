import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tesisguia.vercel.app', 
  integrations: [tailwind(), sitemap()],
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