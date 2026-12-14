# Nexkit

一个**极简、纯静态**的 Next.js 网站模板：落地页、文档（类 VitePress）、博客、价格、FAQ、纯视觉的登录/注册页和控制台演示，内置**多语言**与**深浅色模式**。UI 与动效参考 Makerkit 的 `next-supabase-saas-kit`，但去掉了数据库、认证、支付等所有后端功能。

A minimal, static Next.js starter — landing page, docs, blog, pricing, FAQ, auth & dashboard mockups, i18n and dark mode. No database, no backend.

## 快速开始

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 静态导出到 out/
npm run preview    # 本地预览 out/
npm run typecheck
```

## 特点

- **依赖极少**：运行时只有 `next`、`react`、`react-dom`、`marked`（Markdown 仅在构建时解析）；开发依赖只有 Tailwind CSS v4、`tw-animate-css`、TypeScript
- **纯静态导出**：`output: 'export'`，可部署到 Vercel / Netlify / Cloudflare Pages / GitHub Pages / Nginx
- **多语言**：`/en/...`、`/zh/...` 路由前缀，带类型的词典，无 i18n 库；首次访问按浏览器语言自动跳转并记住选择
- **深浅色**：浅色 / 深色 / 跟随系统，`<head>` 内联脚本保证无闪烁，切换带 View Transition 过渡
- **动效**：入场动画、滚动显现、价格切换动画、SVG 图表绘制、下拉菜单缩放滑入，全部遵循 `prefers-reduced-motion`
- **零 UI 库**：Button、Dropdown、Tile、图标等都是手写的小组件

## 目录

```text
content/docs/<locale>/   文档（Markdown，数字前缀控制排序）
content/blog/<locale>/   博客（Markdown）
src/config.ts            站点名称、链接、默认主题
src/app/globals.css      设计变量（颜色/圆角/字体）+ Markdown 样式
src/i18n/                语言配置与词典（en.ts / zh.ts）
src/app/[locale]/        所有页面
src/components/          组件
```

## 新建网站时要改的地方

1. `src/config.ts` — 名称、网址、GitHub 链接
2. `src/app/globals.css` — `--primary` 等颜色变量
3. `src/components/ui/logo.tsx` 与 `public/favicon.svg` — Logo
4. `src/i18n/dictionaries/*.ts` — 页面文案
5. `content/` — 文档与博客

更多说明见站内文档 `/zh/docs`。

## License

MIT
