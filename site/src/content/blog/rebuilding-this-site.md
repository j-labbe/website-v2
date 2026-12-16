---
title: Rebuilding this site
description: Why the old single-page site became a static Astro site with a blog, and how the page transitions work.
date: 2026-12-15
placeholder: true
---

_Sample post for refining the design. Replace or delete before launch._

The old site was one React page built around a live chart of my GitHub commits. It loaded data after the page appeared, and there was nowhere to write.

## What changed

The new site is static. Astro builds every page ahead of time, and Cloudflare Pages serves the files. There is no server.

- Posts are Markdown files in the repo.
- The GitHub data is read once at build time, so nothing loads after the page appears.
- The site rebuilds after the data pipeline runs.

## Page transitions

Links between pages use the browser's View Transitions API. One rule turns it on for every same-site link:

```css
@view-transition {
  navigation: auto;
}
```

A link and the heading it leads to share a `view-transition-name`, so the label you click moves into place as the next page's heading. Browsers without support navigate normally.

| Piece | Choice |
| --- | --- |
| Framework | Astro |
| Hosting | Cloudflare Pages |
| Posts | Markdown |
| Scripts on a page | Only where a page needs one |
