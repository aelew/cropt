# cropt

See your profile picture at real size on Instagram, Discord, X (Twitter), LinkedIn, TikTok, and YouTube, then export a file for each one.

Crop, zoom, rotate, straighten or flip once, and every preview updates as you edit. Your photo never leaves your browser.

## Development

You need [Bun](https://bun.sh).

```bash
bun install
```

```bash
bun run dev
```

The site opens at http://localhost:3000. Before you commit, run:

```bash
bun run check
```

## Deployment

cropt runs on Cloudflare Workers. Sign in once with `bunx wrangler login`, then:

```bash
bun run deploy
```

To add canonical URLs and a sitemap, copy `.env.example` to `.env` and set `VITE_BASE_URL` to your domain before you build. It is optional.

## Project notes

[AGENTS.md](AGENTS.md) covers the architecture, how to add a platform, and where each avatar size comes from.
