import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sirateelert.github.io',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  server: { port: 3000 },
  // No code blocks on this site. Shiki's inline styles would clash with the security policy.
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data:", "font-src 'self'", "frame-src 'self'", "connect-src 'self'", "object-src 'self'", "base-uri 'self'", "form-action 'none'"],
    },
  },
  vite: { build: { assetsInlineLimit: 0 } },
});
