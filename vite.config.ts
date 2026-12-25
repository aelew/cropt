import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd()).VITE_BASE_URL;

  return {
    server: {
      port: 3000
    },
    resolve: {
      tsconfigPaths: true
    },
    plugins: [
      devtools({
        // piping holds a stream open per tab, and browsers stall at 6 connections per host
        consolePiping: { enabled: false }
      }),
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

          // avoid nested index files so Cloudflare keeps route URLs free of trailing slashes
          autoSubfolderIndex: false
        },

        sitemap: siteUrl ? { host: siteUrl } : undefined
      }),
      viteReact()
    ]
  };
});
