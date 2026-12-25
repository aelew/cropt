import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

import { shapes } from './src/features/crop/shapes';
import { platforms } from './src/platforms/specs';

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd()).VITE_BASE_URL?.replace(
    /\/$/,
    ''
  );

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
        router: {
          // failed route chunk makes the router reload the page, which loses photo and crop
          codeSplittingOptions: { defaultBehavior: [] }
        },

        prerender: {
          enabled: true,
          filter: (page) => page.path !== '/preview/x',

          // avoid nested index files so Cloudflare keeps route URLs free of trailing slashes
          autoSubfolderIndex: false
        }
      }),
      // TanStack defaults lastmod to build time even when a page hasn't changed
      !!siteUrl && {
        name: 'cropt-sitemap',
        applyToEnvironment: (environment) => environment.name === 'client',
        generateBundle() {
          const paths = [
            '/',
            ...platforms.map((platform) => platform.path),
            '/crop',
            ...shapes.map((shape) => shape.path)
          ];
          const entries = paths.map(
            (path) => `  <url><loc>${siteUrl}${path}</loc></url>`
          );

          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: [
              '<?xml version="1.0" encoding="UTF-8"?>',
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
              ...entries,
              '</urlset>'
            ].join('\n')
          });
        }
      },
      viteReact()
    ]
  };
});
