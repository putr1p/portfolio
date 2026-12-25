# putrip.blog

Personal portfolio and blog of Poojil Tripathi, live at **https://putrip.blog**.

Built with [Astro](https://astro.build/), React, Tailwind CSS v4, and [shadcn/ui](https://ui.shadcn.com/) (`radix-nova` preset, monochrome neutral palette), hosted on Netlify.

## Local development

Requires Node 22 (see `.nvmrc`).

```sh
npm install
npm run dev        # dev server at http://localhost:4321
npm run typecheck  # run Astro + TypeScript checks
npm run build      # production build into dist/
npm run preview    # preview the built site locally
```

## Adding shadcn/ui components

```sh
npx shadcn@latest add <component>
```

Components are installed directly into `src/components/ui/` and configured via `components.json`.

## Where things live

- `src/data/site.ts` – site metadata, hero copy, navigation items, and social links
- `src/content.config.ts` – Zod schemas for content collections
- `src/content/experiences/` – work experience entries (Markdown)
- `src/content/projects/` – project entries (Markdown)
- `src/content/blog/` – blog posts (Markdown)
- `src/components/` – React/Astro UI components (`src/components/ui/` holds shadcn/ui primitives)
- `src/pages/` – routes, `sitemap.xml.ts`, and `robots.txt.ts`
- `public/` – favicons and Open Graph preview image

> **Note:** `netlify.toml` enforces a hash-based Content Security Policy. If you change the inline theme script in `src/layouts/BaseLayout.astro`, update the `sha256-...` hash in `netlify.toml`.

## Deployment

Hosted on Netlify (`publish = "dist"`, `command = "npm run build"`). Pushing to `main` deploys to production.
