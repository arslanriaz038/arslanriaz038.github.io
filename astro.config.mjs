// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL and BASE_PATH are set by the deploy workflow.
// For a user site (arslanriaz038.github.io) BASE_PATH is "/".
// For a project site it is "/<repo-name>/".
const site = process.env.SITE_URL ?? 'https://arslanriaz038.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: true },
});
