# ✂️&nbsp;&nbsp;cropt

See how your profile picture looks on social platforms before you upload it.

Check it out at https://cropt.aelew.com!

**Supported platforms:** [Instagram](https://cropt.aelew.com/instagram) · [Discord](https://cropt.aelew.com/discord) · [X (Twitter)](https://cropt.aelew.com/twitter) · [LinkedIn](https://cropt.aelew.com/linkedin) · [TikTok](https://cropt.aelew.com/tiktok) · [YouTube](https://cropt.aelew.com/youtube)

## Features

- **Realistic previews**: See your photo at the sizes each site uses, in light or dark mode
- **One crop for every platform**: Edit your photo once and every preview updates with it
- **Ready-to-upload files**: Export an image sized for each platform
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

Corrections are welcome if a mockup doesn't match the real site. You can edit the [avatar sizes](src/platforms/specs.ts) or the [mockups](src/platforms/previews) directly.

To add a platform or learn how the code is organized, read the [project guide](AGENTS.md).

## Built with

- [TanStack Start](https://tanstack.com/start): Full-stack React framework
- [React](https://react.dev): Library for building user interfaces
- [Zriz](https://zriz.dev): Image cropping and export
- [Tailwind CSS](https://tailwindcss.com): Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com): Customizable component library
