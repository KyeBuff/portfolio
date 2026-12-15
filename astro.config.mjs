// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  site: 'https://kyebuff.github.io',
  integrations: [preact()],
  vite: {
    // three.js is ~550 kB minified and is loaded on its own, after the page.
    build: { chunkSizeWarningLimit: 700 },
  },
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
