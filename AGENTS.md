<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `bunx --no-install @tanstack/intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `bunx --no-install @tanstack/intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->

# cropt

cropt has two tools. Preview shows a profile picture at platform sizes and exports a square file for each platform. Cropper saves standalone images in six shapes. Both process photos in the browser without an account or upload.

The mockups must be accurate: avatar size, crop shape, spacing, type sizes and colors follow the live sites. Do not copy platform logos, icons or full page chrome. Use Lucide icons, invented people and the drawn scenes in `mock.tsx`.

## Commands

Use Bun. Do not add pnpm, npm or Yarn lockfiles.

| Command              | Purpose                                            |
| -------------------- | -------------------------------------------------- |
| `bun install`        | Install dependencies                               |
| `bun run dev`        | Dev server on port 3000                            |
| `bun run check`      | Prettier, ESLint and TypeScript, without writing   |
| `bun run check:full` | The same three, without cached results             |
| `bun run fix`        | The same three, with fixes applied                 |
| `bun run build`      | Production build, which also prerenders every page |
| `bun run preview`    | Serve the production build in the Workers runtime  |
| `bun run deploy`     | Build, then `wrangler deploy`                      |

There are no automated tests yet.

`check` and `fix` cache results in `node_modules/.cache/check`. Cached ESLint can miss type-aware problems in files you did not edit, and plugin upgrades do not clear the cache. Run `bun run check:full` before a deploy and after dependencies change.

## Working quickly

- **Reuse a running dev server.** Before you start one, run `curl -s -m 5 http://localhost:3000/ | grep -o '<title>[^<]*'`. If it prints a cropt title and the server runs from your checkout, open that URL in the browser. Otherwise, start one and use the port it prints.
- **Wait for a condition, not a fixed time.** Local pages are usually interactive within half a second. After you open one, run the script below, which returns once React has hydrated the page. Use a fixed wait only for an animation, and only for its length.
- **Do not retry a page that hangs.** Check it with `curl`. If the server answers, close unused tabs or open `http://cropt.localhost:3000`, which has its own connection limit.

```js
await new Promise((resolve, reject) => {
  const deadline = Date.now() + 5000;
  const hydrated = () =>
    [...document.querySelectorAll('a, button')].some((element) =>
      Object.keys(element).some((key) => key.startsWith('__react'))
    );

  const poll = () => {
    if (hydrated()) resolve('ready');
    else if (Date.now() > deadline) reject(new Error('page did not hydrate'));
    else setTimeout(poll, 50);
  };

  poll();
});
```

## Writing style

Use the Oxford comma before the final “and” or “or” in lists of three or more items.

## Code style

- **Code comments**: use the `code-comments` skill whenever writing, refactoring, or reviewing code. Add a comment only for a reason or constraint the code cannot convey. Keep comments to one or two lines. Start with lowercase, preserve the case of acronyms and names, and omit the final period.
- **Code spacing**: use the `code-spacing` skill whenever writing, refactoring, or reviewing code.

## Stack

- TanStack Start with React 19, TypeScript 6 (strict) and Vite 8
- TanStack Router file routes, and TanStack Query for the export mutation
- Tailwind CSS 4 and shadcn/ui on Base UI, scaffolded from preset `bIpUA2U`. The theme in `src/styles.css` is custom, so do not apply a preset again
- Intern Variable for the studio and system monospace for pixel measurements
- Zriz (`@zriz/react`, `@zriz/core`) for cropping and export
- Cloudflare Workers through `@cloudflare/vite-plugin`

## How the project was scaffolded

The TanStack CLI ran in a scratch folder with this exact command, and the result was merged into this repository:

```bash
npx @tanstack/cli@latest create my-tanstack-app --agent --package-manager pnpm --tailwind --deployment cloudflare --add-ons tanstack-query
```

Follow-up commands:

```bash
npx @tanstack/intent@latest install
npx @tanstack/intent@latest list
bunx --bun shadcn@latest init --preset bIpUA2U --base base --pointer -y
bunx --bun shadcn@latest apply --preset bIpUA2U -y
```

Changes made after the CLI ran:

- pnpm was replaced with Bun, and ESLint was added with `@tanstack/eslint-config`.
- Starter demo pages, header, footer and theme toggle were removed.
- Prettier and TypeScript settings follow the lookup.tools frontend.

Every requested integration is in use: Tailwind, Cloudflare, TanStack Query and Intent.

## Environment variables

| Name                        | Required | Purpose                                                                                 |
| --------------------------- | -------- | --------------------------------------------------------------------------------------- |
| `VITE_BASE_URL`             | No       | Public origin without a trailing slash. Adds canonical URLs, `og:url` and `sitemap.xml` |
| `VITE_PLAUSIBLE_SCRIPT_URL` | No       | Plausible script. Without it, pages have no analytics. Set only in `.env.production`    |

Both are read at build time. `.env.production` holds the live domain, and `.env.development` holds `http://localhost:3000` for the dev server. `.env.production` is not in Git, so create it with both variables before you deploy from a new checkout. These files win over `.env`. Without `VITE_BASE_URL` the build works, but has no canonical URLs and no sitemap. `public/robots.txt` repeats the domain.

The dev server has canonical URLs but no sitemap. To check one with local URLs, run `bun run build --mode development`. Do not deploy that build.

## Deployment

`wrangler login` once, then `bun run deploy`. The Worker is named `cropt` in `wrangler.jsonc`. Cloudflare serves the prerendered HTML as static assets, and the Worker answers only what is left, such as 404 pages.

## Architecture

- `src/routes/_studio.tsx` is a pathless layout. It keeps the cropper mounted across both tools so the photo survives navigation. Platform previews share a square crop.
- `src/features/studio/` owns the shared photo, crop controls, avatar painting, and platform export.
- `src/features/crop/` owns the standalone editor, shape presets, and masked exports. The routes under `_studio.crop.*.tsx` supply each page’s metadata, heading, and tip.
- `vite.config.ts` builds the sitemap from `/`, the platform paths, `/crop`, and the shape paths. Keep the redirect from `/preview/x` to `/preview/twitter` out of the sitemap and prerendered pages.
- `src/platforms/specs.ts` is the place for avatar sizes, platform colors, platform fonts and export settings. A color that one mockup uses once stays in that preview file.
- `src/platforms/previews/` has one independent file per platform. They share only the neutral pieces in `mock.tsx` and the names in `identity.tsx`. Each file also exports a small `Glance` for the homepage, listed in `glances.ts`.
- `src/components/ui/` is generated by shadcn. Add to it with `bunx --bun shadcn@latest add <component>`.

Decisions to keep:

- **One crop, two outputs.** Previews and exports both read the Zriz crop. `CropPainter` draws it once per frame and copies it to each avatar canvas, so previews do not rerender React.
- **Platform exports stay square.** The preview editor uses a circle, but `exportCrop` gets `shape: 'rect'` because platforms apply their own mask. Cropper applies the selected mask to the downloaded image. Neither tool scales up.
- **Exports skip the original when they can.** `export-photo.ts` exports from the preview when it has enough pixels and is an exact half, quarter, and so on of the photo. Other exports decode the original. Use it instead of `exportCrop` so both tools stay fast.
- **Mockups have their own theme.** The preview toggle sets `data-mock-scheme`, which is `system` until someone uses it, so previews start in the site theme. `MockSurface` puts the light and dark spec colors into the `mock-*` Tailwind colors, and `styles.css` picks one. Use `mock-dark:` for a dark-only difference. The site follows the system theme through the `dark` class, which an inline script in `__root.tsx` sets before first paint.
- **The preview editor fits short windows.** On desktop, `--mat-height` shrinks the crop area so the export button stays in view. If you add a row to the panel, update the height it subtracts.
- **The export size line warns about quality.** It turns amber below `upload.minimum`, or below twice the largest avatar size.
- **Names are shared and editable.** Previews get the visitor's names from `DisplayName`, `Username` and `FirstName` in `src/platforms/identity.tsx`, never as plain text. Edits stay in memory until reload. Homepage mockups are links, so names there are read-only.
- **Mockups use container queries.** Use `@xl:` and `@max-xl:` in previews, not `sm:` or `md:`, because the editor column takes part of the screen.
- **The preview editor docks on phones.** Below `md`, once there is a photo, the editor becomes a panel fixed to the bottom that folds down to an export bar. The mockup stays visible above it while the crop changes.
- **Keep the studio neutral.** Use a subtle grid in the crop area, high-contrast monochrome actions and blue for focus, selection and crop details.
- **Dimension lines mark real sizes.** `DimensionLine` is always drawn at the length it names, in the size strip and in the homepage size comparison. Do not use it as decoration.

### Add a platform

1. Add a spec to `src/platforms/specs.ts` and to the `platforms` array.
2. Add `src/platforms/previews/<id>.tsx` with a list of views and a `Glance`.
3. Add the `Glance` to `src/platforms/glances.ts`.
4. Add `src/routes/_studio.preview.<slug>.tsx` and match its `/preview/<slug>` path to the platform spec.
5. Add `public/logos/<id>.svg`. If the logo needs a dark version, also add `<id>-dark.svg` and include the platform in `hasDarkLogo` in `platform-logo.tsx`.

Navigation, homepage, export, sitemap, and prerendering pick it up from there.

## Where the avatar sizes come from

Keep the source of measurements in this file. Do not mention supplied screenshots in public copy, metadata, or sharing images.

Sizes are CSS pixels on desktop web. Measurements come from live pages on 2026-12-22 and a signed-in Helium check on 2026-12-23. Unverified sizes are estimates.

| Platform  | Measured                                                                                                                        | Not verified                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| BeReal    | Mobile screenshots at 3×, profile 402 × 450 pt, feed, post detail and comment 32 pt                                             | Upload crop alignment                          |
| Beli      | Mobile screenshots, 402 pt wide, from 2026-12-24: profile 100, feed post 60, ask for recs 44, tab bar 30, restaurant friends 20 | Dark theme                                     |
| Instagram | Profile 150, inbox 56, post 32, comment 32                                                                                      | Mobile profile 77, chat header 44, message 28  |
| Discord   | Full profile 120, popout 80, direct messages 32, your panel 32                                                                  | Message 40, member list 32, voice 24, reply 16 |
| X         | Profile 134 (inside a 4 px ring), post 40, reply 40, quoted post 24                                                             | Chat header 64, inbox 40                       |
| LinkedIn  | Profile 152 (inside a 4 px ring), feed sidebar 76, post 48, comment 32                                                          | Inbox 56, message 40                           |
| TikTok    | Profile 172, comment 32, video 24, reply 24                                                                                     | Inbox 48, message 32                           |
| YouTube   | Channel 160 (72 on mobile web), watch page 40, home 36, comment 36, 24 px thumbnails                                            | Reply 24, live chat 24                         |

## Where the mockup fonts and colors come from

Fonts are declared in `src/platforms/fonts.css`, and each spec lists its stack. Browsers download a font only when a mockup uses it.

| Platform            | Live site                                                                                   | Mockup                                                              |
| ------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| BeReal              | iOS system font, black background in supplied screenshots                                   | System font and screenshot colors in both themes                    |
| Beli                | iOS system font, Playfair Display for restaurant names, light theme in supplied screenshots | The same, with screenshot colors in both themes                     |
| Instagram, LinkedIn | System font                                                                                 | The same                                                            |
| YouTube             | Roboto, YouTube Marquee for channel and video titles                                        | Roboto, with locally installed YouTube Marquee when available       |
| TikTok              | TikTok Sans                                                                                 | The same, from its open release. Profile names use the display cut  |
| Discord             | gg sans, private                                                                            | Schibsted Grotesk at 92%, matched against 14–20 px labels in Helium |
| X                   | Chirp, private                                                                              | Libre Franklin at 99%, within about 1.5% of the original text width |

Do not bundle gg sans or Chirp. They have no open license.

The studio uses Intern, declared in `src/styles.css`. `Intern-Latin.woff2` is a subset with every weight, and browsers download the full `Intern-Variable.woff2` only for characters outside it. After you change the full file, or need another OpenType feature, run this from the root (fontTools with `brotli`) and keep `--unicodes` equal to `unicode-range`:

```bash
pyftsubset src/fonts/Intern-Variable.woff2 --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2212' --layout-features+=tnum --name-IDs='*' --flavor=woff2 --output-file=src/fonts/Intern-Latin.woff2
```

Do not preload it. A preload delayed the largest paint on slow phones.

Colors were read on 2026-12-23 from each site's own tokens, stylesheets or rendered elements, in light and dark. Discord dark is its default "Dark" theme, and X dark is "Lights out". Do not adjust them for contrast. The X layout was checked in Dim. Keep the Lights out palette for dark previews. Open conversations, selected inbox rows, the light Instagram mention color and TikTok message bubbles still need a live check.

## Upload limits

- BeReal uses a 1350 px square JPG to cover the 450 pt profile at 3×. Official upload limits are unverified.
- Beli uses a 1080 px square JPG. Official upload limits are unverified.
- LinkedIn: [official help page](https://www.linkedin.com/help/linkedin/answer/a549049), read directly.
- X: [official help page](https://help.x.com/en/managing-your-account/common-issues-when-uploading-profile-photo), known only through a search summary.
- YouTube: [official help page](https://support.google.com/youtube/answer/10456525?hl=en), known only through a search summary. 800 × 800 comes from third parties.
- Discord, Instagram and TikTok: no official source could be read. TikTok sources disagree on the minimum (20 px or 200 px), and the site says 200.

When you confirm a size, update `specs.ts` and this table together.

## Known gotchas

- `intent install` writes `bunx --package @tanstack/intent intent ...` in the block at the top of this file, which Bun 1.4.5 rejects. The block is corrected by hand, so check it after running `install` again.
- `intent install` fails without a prompt unless `intent.skills` exists in `package.json`.
- Do not run `dev` and `preview` at the same time. On macOS the second one failed with `write EPIPE`, because the system killed `workerd` while another process held the same file. Stop both, then start one.
- After dependencies change, restart the dev server. An old one can fail with "Failed to fetch dynamically imported module".
- `autoSubfolderIndex` must stay `false`. Otherwise Cloudflare redirects `/preview/instagram` to `/preview/instagram/`.
- Do not use `light-dark()` for mockup colors. Lightning CSS compiles it in a way that breaks a preview theme that differs from the site theme.
- Lucide names flip icons after the mirror line, so "Flip horizontally" uses `CaretsToAxisDashedVertical`.
- `patches/` changes three things in Zriz. It reduces how far and how fast a crop bounces at its edges. For photos over 3584 px, it halves the photo in whole steps to make the preview, and draws an export from that preview like any other step. It also decodes only the part around the crop when a zoomed photo is sharpened or exported. That change is only in `dist`, mostly in `decode-box.js`. Bun applies the patch only to `@zriz/core` 0.3.0, so make a new one when that version changes.
- `cn` comes from the `cn` package that shadcn installs. `src/lib/utils.ts` re-exports it.
- Prettier sorts Tailwind classes, so scripted text replacements on class names can silently miss.

## Next steps

- Check the remaining unverified avatar sizes. Most are in private messages.
- Add tests for the export and for the crop surviving navigation.
- Ideas outside the first version: comparisons, a crop per platform, quality checks, background removal, batch export and banners.
