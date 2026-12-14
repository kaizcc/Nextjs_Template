---
title: Animations Without Libraries
description: Entrance effects, scroll reveals and chart drawing with pure CSS.
date: 2026-10-30
---

The motion you see across the site uses **zero animation libraries**:

- `tw-animate-css` utilities such as `animate-in fade-in slide-in-from-top-12`
- A 30-line `Reveal` component built on `IntersectionObserver`
- SVG `stroke-dashoffset` for the chart "draw" effect

All of it respects `prefers-reduced-motion`.
