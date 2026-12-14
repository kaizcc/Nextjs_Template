---
title: 品牌
description: 修改名称、Logo 和颜色。
---

## 站点设置

```ts
// src/config.ts
const config = {
  name: 'Nexkit',
  url: 'https://example.com',
  github: 'https://github.com/you/repo',
  theme: 'system', // 'light' | 'dark' | 'system'
};
```

## 颜色

模板默认是黑白配色：浅色为白底黑字，深色为黑底白字。所有颜色都是 `src/app/globals.css` 中的 CSS 变量 —— 想加品牌色，同时修改 `:root` 和 `.dark` 中的 `--primary`（以及 `--primary-foreground`）：

```css
:root {
  --primary: hsl(0 0% 9%); /* 例如紫色：hsl(262 83% 58%) */
}
.dark {
  --primary: hsl(0 0% 98%);
}
```

## Logo

Logo 是 `src/components/ui/logo.tsx` 里的内联 SVG —— 把 `LogoMark` 换成你自己的图形即可。别忘了同时替换 `public/favicon.svg`。
