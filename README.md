# putrip.blog

Personal portfolio and blog of Poojil Tripathi, live at **https://putrip.blog**.

Built with [Eleventy](https://www.11ty.dev/) and hosted on Netlify. Content lives in Markdown/JSON
files under `src/` and is edited directly in the repo (no CMS).

## Local development

Requires Node 22 (see `.nvmrc`).

```sh
npm install
npm start        # dev server with hot reload at http://localhost:8080
npm run build    # production build into _site/
```

## Where things live

- `src/_data/` – site-wide settings (`global.json`, `metadata.json`, `home.json`)
- `src/pages/` – top-level pages (about, contact, blog, projects, experiences)
- `src/posts/` – blog posts
- `src/projects/` – project entries
- `src/experiences/` – work experience entries

Pushing to `main` triggers a Netlify deploy.

## Credit

Based on the [fernfolio](https://github.com/TylerMRoderick/fernfolio-11ty-template) Eleventy template.
