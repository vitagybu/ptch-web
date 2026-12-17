// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Final production address. Change it once the domain is registered
// (or set SITE_URL in the hosting provider's environment variables).
const SITE = process.env.SITE_URL || 'https://pt-ch.cz';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'cs', locales: { cs: 'cs-CZ', en: 'en-GB' } },
      filter: (page) => !/\/(dekujeme|thank-you)\/$/.test(page),
    }),
  ],
});
