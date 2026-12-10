import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://examhub.pk',
  trailingSlash: 'never',
  output: 'hybrid',
  redirects: {
    '/subjects/automobile-engineering': '/subjects',
    '/subjects/biotechnology': '/subjects',
    '/subjects/home-science': '/subjects',
    '/subjects/human-resource-management': '/subjects/management',
    '/subjects/marketing': '/subjects/commerce',
    '/subjects/mass-communication': '/subjects',
    '/subjects/pharmacy': '/subjects',
    '/subjects/philosophy': '/subjects',
    '/subjects/political-science': '/subjects/pakistan-studies',
    '/subjects/sociology': '/subjects',
  },
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
