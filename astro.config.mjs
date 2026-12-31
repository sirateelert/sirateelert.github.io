import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sirateelert.github.io',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  server: { port: 3000 },
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data:", "font-src 'self'", "frame-src 'self'", "connect-src 'self'", "object-src 'self'", "base-uri 'self'", "form-action 'none'"],
    },
  },
  vite: { build: { assetsInlineLimit: 0 } },
});
