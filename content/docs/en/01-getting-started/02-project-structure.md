---
title: Project Structure
description: Where everything lives.
---

```text
content/
  docs/<locale>/...     Markdown documentation (this site!)
  blog/<locale>/...     Markdown blog posts
src/
  config.ts             Site name, URLs, default theme
  app/
    globals.css         Design tokens + Markdown styles
    [locale]/(site)/    Landing, pricing, FAQ, blog, docs
    [locale]/auth/      Visual sign-in / sign-up
    [locale]/dashboard/ Dashboard demo
  components/           Header, footer, switchers, mockups...
  components/ui/        Button, Dropdown, Tile, icons...
  i18n/                 Locales and dictionaries
  lib/                  Markdown loader, theme helpers
```

## Server vs client

Pages are **server components** rendered at build time. Only interactive bits — dropdowns, the theme switcher, the pricing toggle, the docs sidebar — are client components, which keeps the JavaScript bundle small.
