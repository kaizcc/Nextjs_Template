---
title: Designing with CSS Variables
description: How a handful of tokens drive the whole look — including dark mode.
date: 2026-11-18
---

Every color in this template is a CSS variable. Light and dark themes simply provide different values:

```css
:root { --background: hsl(0 0% 100%); }
.dark { --background: hsl(224 71.4% 4.1%); }
```

Tailwind maps those variables to utilities like `bg-background` and `text-primary`, so components never hard-code a theme.

> Tip: change `--primary` and the whole site — buttons, gradients, glows — follows.
