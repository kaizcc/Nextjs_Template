---
title: 深色模式
description: 浅色、深色与跟随系统，切换无闪烁。
---

`<head>` 中的一段内联小脚本会在**首次绘制之前**从 `localStorage` 读取已保存的主题，并在 `<html>` 上切换 `dark` 类，因此永远不会闪现错误的主题。

## 样式

在任何地方使用 Tailwind 的 `dark:` 变体：

```tsx
<div className="bg-white dark:bg-dark-900" />
```

## 切换

`ThemeToggle`（页头）和 `ThemeSegmented`（设置页）都会调用 `applyTheme()`，在支持的浏览器中使用 View Transitions API 实现平滑过渡。在“跟随系统”模式下，网站会实时响应系统主题变化。
