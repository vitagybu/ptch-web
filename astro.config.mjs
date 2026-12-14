// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Final production address. Change it once the domain is registered
// (or set SITE_URL in the hosting provider's environment variables).
const SITE = process.env.SITE_URL || 'https://www.example.cz';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // The projects overview is linked only once there are 2+ projects.
      // Remove '/projekty/' and '/en/projects/' from this list at that point.
      filter: (page) => !['/projekty/', '/en/projects/'].some((p) => page.endsWith(p)),
      i18n: { defaultLocale: 'cs', locales: { cs: 'cs-CZ', en: 'en-GB' } },
    }),
  ],
});
