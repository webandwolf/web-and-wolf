# Web & Wolf front-end prototype

Interactive homepage prototype built with React, Vite, Tailwind CSS, and the existing Web & Wolf image assets.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Review the site at `http://web-and-wolf.test`.

Herd proxies that project domain to Vite's loopback server on port 3000. The loopback address is an implementation detail for Herd and is not a separate preview or build.

## Project structure

- `src/app/router.tsx` is the route registry for the future multi-page site.
- `src/pages/` contains route-level page modules and is code-split by Vite.
- `src/content/` keeps approved written content separate from presentation code.
- `src/content/siteContent.ts` also contains the CMS-shaped hero gallery and per-service media records.
- `src/components/` contains reusable interactive gallery, service-media, and section-rule systems.
- `src/styles.css` contains the shared design system and interaction styling.
- `public/` contains self-hosted fonts and static assets.

The production output is a portable `dist/` directory. It can be served by Nginx, Caddy, Apache, or another VM web server. Client-side routes must fall back to `index.html`; the exact server rule can be added after the VM and web server are selected.

## Validation

```bash
npm run check
npm run build
```
