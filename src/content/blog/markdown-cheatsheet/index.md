---
title: Markdown cheatsheet
description: Everything a post can contain, in one place. A draft, so it only appears when you run the site locally.
pubDate: 2026-11-27
tags: [reference]
heroImage: ./cover.jpg
heroAlt: A red pilcrow mark on a cream background
draft: true # drafts show in `pnpm dev` but are left out of the published site
---

This post is a reference for writing. It is marked `draft: true`, so it is visible while you run the site on your computer but never published. Keep it around, or delete the folder.

This post is a folder (`markdown-cheatsheet/index.md`) instead of a single file, so its images can sit right next to it. The cover image above comes from `heroImage: ./cover.jpg` in the frontmatter.

## Headings

Use `##` for sections and `###` for subsections. The post title is already the top-level heading.

### A subsection

Text under a subsection.

## Text

Regular paragraphs are separated by a blank line. You can write _italic_, **bold**, `inline code`, and [links](https://astro.build). A line with only `---` draws a rule.

> A block quote, for quoting someone else or setting a passage apart.

## Lists

- An item
- Another item
  - A nested item

1. First
2. Second

- [x] A finished task
- [ ] An unfinished one

## Images

Put the image file in the post's folder and refer to it by a relative path:

![The same pilcrow image, used inline](./cover.jpg)

## Code

```js
function greet(name) {
  return `Hello, ${name}`;
}
```

## Tables

| Thing  | Notes                          |
| ------ | ------------------------------ |
| Tables | Scroll on small screens        |
| Align  | With colons in the divider row |

## Footnotes

A sentence that needs a source.[^1]

[^1]: The footnote text appears at the bottom of the post.

## Math

Inline math like $E = mc^2$, or a block:

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$

Write `\$` when you want a literal dollar sign.
