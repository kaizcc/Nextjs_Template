---
title: 不依赖动画库的动效
description: 用纯 CSS 实现入场效果、滚动显现和图表绘制动画。
date: 2026-10-30
---

你在网站上看到的动效**没有使用任何动画库**：

- `tw-animate-css` 提供的工具类，例如 `animate-in fade-in slide-in-from-top-12`
- 一个基于 `IntersectionObserver`、约 30 行的 `Reveal` 组件
- 用 SVG 的 `stroke-dashoffset` 实现图表“绘制”效果

所有动效都会遵循 `prefers-reduced-motion` 设置。
