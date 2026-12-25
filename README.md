# ✂️&nbsp;&nbsp;cropt

See how your profile picture looks on different social media platforms before you upload it.\
Try the [profile picture previews](https://cropt.aelew.com/) or [crop an image](https://cropt.aelew.com/crop) to a custom shape!

**Supported preview platforms:**\
[Instagram](https://cropt.aelew.com/preview/instagram) · [Discord](https://cropt.aelew.com/preview/discord) · [X (Twitter)](https://cropt.aelew.com/preview/twitter) · [LinkedIn](https://cropt.aelew.com/preview/linkedin) · [TikTok](https://cropt.aelew.com/preview/tiktok) · [YouTube](https://cropt.aelew.com/preview/youtube) · [BeReal](https://cropt.aelew.com/preview/bereal)

## Features

- **Realistic previews**: See your photo at the sizes each site uses, in light or dark mode
- **One crop for every platform**: Edit your photo once and every preview updates with it
- **Ready-to-upload files**: Export an image sized for each platform
- **Standalone cropper**: Crop and export in different shapes
- **Private by design**: Your photo never leaves your browser

## Development

With [Bun](https://bun.sh) installed, run:

```bash
bun install
bun run dev
```

The site opens at http://localhost:3000.

## Contributing

Before you commit, run this to fix formatting and catch errors:

```bash
bun run fix
```

Corrections are welcome if a mockup doesn't match the real site. These files are a good place to start:

- [`src/platforms/specs.ts`](src/platforms/specs.ts): Avatar sizes and colors
- [`src/platforms/previews`](src/platforms/previews): Platform mockups
- [`AGENTS.md`](AGENTS.md): Architecture and how to add a platform

## Built with

- [TanStack Start](https://tanstack.com/start): Full-stack React framework
- [React](https://react.dev): Library for building user interfaces
- [Zriz](https://zriz.dev): Image cropping and export
- [Tailwind CSS](https://tailwindcss.com): Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com): Customizable component library
