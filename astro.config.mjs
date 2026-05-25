// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL ?? process.env.URL ?? 'https://global-data-dashboard.netlify.app';

export default defineConfig({
  site,
  output: 'static',
  integrations: [svelte(), sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
