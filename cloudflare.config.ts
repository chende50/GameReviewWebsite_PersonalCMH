import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'caesgamereviews',
    compatibilityDate: '2026-12-17',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
  },
});