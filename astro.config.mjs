import { defineConfig } from 'astro/config';

// Static output on purpose so the site hosts on Cloudflare Pages without a Node server.
export default defineConfig({
  site: 'https://mitest.hamizan.my.id',
  output: 'static',
});
