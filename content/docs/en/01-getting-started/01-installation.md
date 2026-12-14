---
title: Installation
description: Clone the repository and run the development server.
---

## Requirements

- Node.js **20** or newer
- npm (or pnpm / yarn / bun)

## Clone and install

```bash
git clone <your-repo-url> my-site
cd my-site
npm install
```

## Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to your saved or browser language, e.g. `/en/` or `/zh/`.

## Build

```bash
npm run build     # outputs static files to ./out
npm run preview   # serves ./out locally
```

## Scripts

| Script | Description |
| --- | --- |
| `dev` | Start Next.js in development mode |
| `build` | Static export into `out/` |
| `preview` | Serve the exported site |
| `typecheck` | Run the TypeScript compiler |
