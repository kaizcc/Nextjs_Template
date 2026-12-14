---
title: 用 CSS 变量做设计
description: 少量设计变量如何驱动整体外观 —— 包括深色模式。
date: 2026-11-18
---

模板中的每一种颜色都是 CSS 变量。浅色与深色主题只是提供了不同的取值：

```css
:root { --background: hsl(0 0% 100%); }
.dark { --background: hsl(224 71.4% 4.1%); }
```

Tailwind 把这些变量映射为 `bg-background`、`text-primary` 等工具类，因此组件从不硬编码主题。

> 小技巧：修改 `--primary`，整个网站的按钮、渐变和光晕都会随之改变。
