---
title: Branding
description: Change the name, logo and colors.
---

## Site settings

```ts
// src/config.ts
const config = {
  name: 'Nexkit',
  url: 'https://example.com',
  github: 'https://github.com/you/repo',
  theme: 'system', // 'light' | 'dark' | 'system'
};
```

## Colors

The template ships a monochrome palette: black on white, and white on near-black. All colors are CSS variables in `src/app/globals.css` — to add a brand color, change `--primary` (and `--primary-foreground`) in both `:root` and `.dark`:

```css
:root {
  --primary: hsl(0 0% 9%); /* e.g. hsl(262 83% 58%) for violet */
}
.dark {
  --primary: hsl(0 0% 98%);
}
```

## Logo

The logo is an inline SVG in `src/components/ui/logo.tsx` — replace `LogoMark` with your own mark. Don't forget `public/favicon.svg`.
