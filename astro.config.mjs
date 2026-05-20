import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://a1kirjaus.com',
  integrations: [tailwind({ applyBaseStyles: false })],
  server: {
    port: 4321,
    host: 'localhost'
  },
  build: {
    format: 'directory'
  }
});
