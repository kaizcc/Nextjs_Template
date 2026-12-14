---
title: 安装
description: 克隆仓库并启动开发服务器。
---

## 环境要求

- Node.js **20** 或更高版本
- npm（或 pnpm / yarn / bun）

## 克隆并安装

```bash
git clone <your-repo-url> my-site
cd my-site
npm install
```

## 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。根路径会根据你保存的语言或浏览器语言跳转，例如 `/en/` 或 `/zh/`。

## 构建

```bash
npm run build     # 输出静态文件到 ./out
npm run preview   # 在本地预览 ./out
```

## 脚本

| 脚本 | 说明 |
| --- | --- |
| `dev` | 以开发模式启动 Next.js |
| `build` | 静态导出到 `out/` |
| `preview` | 预览导出的网站 |
| `typecheck` | 运行 TypeScript 类型检查 |
