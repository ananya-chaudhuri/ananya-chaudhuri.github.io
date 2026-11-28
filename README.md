# My website

A personal site built with [Astro](https://astro.build) and the [Pilcrow](https://github.com/ondelva/astro-theme-pilcrow) theme (MIT, by ondelva). Everything you write is a Markdown file.

## Run it

Needs Node 22.12+ and pnpm 10 (`npm i -g pnpm@10`).

```sh
pnpm install
pnpm dev      # preview at http://localhost:4321 (drafts are visible here)
pnpm build    # the finished site goes to dist/
```

## Where things live

| What                          | File                                                           |
| ----------------------------- | -------------------------------------------------------------- |
| Name, URL, menu, social links | `src/config.ts`                                                |
| Home page text                | `src/content/home.md`                                          |
| About page                    | `src/content/pages/about.md`                                   |
| Any other page (`/now`, …)    | `src/content/pages/<name>.md`                                  |
| Blog posts                    | `src/content/blog/<slug>.md`                                   |
| Blog post with images         | `src/content/blog/<slug>/index.md` + images in the same folder |
| Logo, favicon                 | `src/assets/logo.svg`, `public/favicon.svg`                    |
| Colors and fonts              | `@theme` block in `src/styles/global.css`                      |

A new page in `src/content/pages/` appears at `/<name>/` automatically. To put it in the top menu, add it to `nav.header` in `src/config.ts`.

## Writing a post

Create `src/content/blog/my-new-post.md`:

```md
---
title: My new post
description: One sentence, up to 160 characters, shown in lists and link previews.
pubDate: 2026-12-01
tags: [notes]
# updatedDate: 2026-12-05
# heroImage: ./cover.jpg   # needs the folder form, plus heroAlt
# heroAlt: What the image shows
# draft: true              # visible in `pnpm dev`, left out of the published site
---

Write here.
```

`src/content/blog/markdown-cheatsheet/` is a draft showing every formatting option (headings, images, code, tables, footnotes, math). Open it at `/blog/markdown-cheatsheet/` while `pnpm dev` is running.

## Optional extras (in `src/config.ts`)

- **Contact form:** add a free key from [web3forms.com](https://web3forms.com) to `forms.web3formsKey`, then uncomment Contact in `nav.header`.
- **Newsletter box on the home page:** set `forms.newsletter.action`, then `newsletter.show: true` in `home.md`.
- **Analytics:** Plausible, Umami or GA4 under `analytics`.

## Publishing (GitHub Pages)

1. Create a repo named exactly `<your-username>.github.io` on GitHub.
2. In `src/config.ts`, set `site.url` to `https://<your-username>.github.io`.
3. Push this folder to the repo's `main` branch (include `pnpm-lock.yaml`).
4. In the repo, go to **Settings → Pages → Source** and pick **GitHub Actions**.

Every push to `main` then rebuilds and publishes the site (`.github/workflows/deploy.yml`). Progress shows in the repo's **Actions** tab.

Custom domain: add `public/CNAME` containing just the domain (e.g. `www.example.com`), set `site.url` to it, and point your DNS at GitHub Pages.
