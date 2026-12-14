---
title: Deployment
description: Ship the static output anywhere.
---

`npm run build` writes a fully static site to `out/`.

## Vercel / Netlify / Cloudflare Pages

Import the repository — the build command is `npm run build` and the output directory is `out`.

## GitHub Pages / Nginx / S3

Upload the contents of `out/`. Each route is exported as `route/index.html` (`trailingSlash: true`), which works on virtually every static host. The `404.html` page is generated automatically.

> Need server features later (API routes, auth, middleware)? Remove `output: 'export'` from `next.config.ts` and deploy as a regular Next.js app.
