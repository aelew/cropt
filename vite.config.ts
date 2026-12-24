import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd()).VITE_SITE_URL;

  return {
    server: {
      port: 3000
    },
    resolve: {
      tsconfigPaths: true
    },
    plugins: [
      devtools(),
      cloudflare({
        viteEnvironment: {
          name: 'ssr'
        }
      }),
      tailwindcss(),
      tanstackStart({
        prerender: {
          enabled: true,
          crawlLinks: true,
          filter: (page) => page.path !== '/x',
          failOnError: true,

          // Cloudflare adds a trailing slash when serving a nested index.html
          autoSubfolderIndex: false
        },

        // sitemap entries need absolute URLs
        sitemap: siteUrl ? { host: siteUrl } : undefined
      }),
      viteReact()
    ]
  };
});
