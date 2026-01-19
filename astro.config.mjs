// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],
  build: {
    assetsPrefix: {
      js: 'https://cdn.example.com',
      css: 'https://cdn.example.com',
      fallback: 'https://cdn.example.com',
    },
    inlineStylesheets: 'never', // Force external CSS files
  },
});
