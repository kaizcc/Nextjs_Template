---
title: Dark Mode
description: Light, dark and system themes without a flash.
---

A tiny inline script in `<head>` reads the saved theme from `localStorage` and toggles the `dark` class on `<html>` **before the first paint**, so there is never a flash of the wrong theme.

## Styling

Use Tailwind's `dark:` variant anywhere:

```tsx
<div className="bg-white dark:bg-dark-900" />
```

## Switching

`ThemeToggle` (header) and `ThemeSegmented` (settings page) call `applyTheme()`, which uses the View Transitions API for a smooth cross-fade where supported. In *system* mode the site follows OS changes live.
