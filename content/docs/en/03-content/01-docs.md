---
title: Documentation
description: Add pages to this VitePress-like docs site.
---

## File layout

```text
content/docs/en/
  01-getting-started/
    index.md            -> /en/docs/getting-started
    01-installation.md  -> /en/docs/getting-started/installation
  04-deployment.md      -> /en/docs/deployment
```

Numeric prefixes set the **order** in the sidebar and are removed from URLs. A folder's `index.md` is the section page; its children are listed as cards below it.

## Frontmatter

```md
---
title: Installation
description: Clone the repository and run the development server.
---
```

## Features

- Sidebar with collapsible sections
- "On this page" outline with scroll-spy (from `##` and `###` headings)
- Heading anchors, copy buttons on code blocks
- Previous / next links and an *Edit on GitHub* link

Links starting with `/` are automatically prefixed with the current locale, so `[pricing](/pricing)` just works.
