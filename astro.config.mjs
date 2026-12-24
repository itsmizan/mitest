import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Static output on purpose so the site hosts on Cloudflare Pages without a Node server.
export default defineConfig({
  site: 'https://mitest.hamizan.my.id',
  output: 'static',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },
});