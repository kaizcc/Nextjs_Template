---
title: 部署
description: 把静态产物部署到任何地方。
---

`npm run build` 会把完整的静态网站输出到 `out/`。

## Vercel / Netlify / Cloudflare Pages

导入仓库即可 —— 构建命令为 `npm run build`，输出目录为 `out`。

## GitHub Pages / Nginx / S3

上传 `out/` 中的全部内容。每个路由都会导出为 `route/index.html`（`trailingSlash: true`），几乎适用于所有静态托管。`404.html` 会自动生成。

> 以后需要服务端功能（API 路由、认证、中间件）？删除 `next.config.ts` 中的 `output: 'export'`，按普通 Next.js 应用部署即可。
