import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://albertosanz.dev',
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        try {
          const url = new URL(page);
          return url.pathname !== '/' && url.pathname !== '';
        } catch {
          return true;
        }
      },
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es',
          en: 'en',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
