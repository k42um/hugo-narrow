---
title: "Creating a post with front matter"
date: 2026-12-22
draft: false
slug: "post-front-matter"
summary: "Create your first post and see which text appears under the title and in the post list."
description: "Create a post in Hugo Narrow and set its publication date, URL, summary, and tags in YAML."
tags: ["Hugo", "Markdown"]
categories: ["demo"]
series: ["Test"]
series_order: 1
aliases:
  - "/posts/series-basics/"
  - "/posts/series-advanced/"
---

## Create a post

Run this command from the root of your Hugo site.

```sh
hugo new content posts/sample/index.md
```

Open the newly created `content/posts/sample/index.md` file. The settings between the two `---` lines at the top are called **front matter**. Set the title, publication date, and other fields in YAML, then [write the body in Markdown]({{< relref "/projects/markdown-test" >}}) below the closing `---`.

## Languages and file names

**Add the language code before the extension, as in `index.ja.md` for Japanese.** Keep translations in the same folder. Here is a site with English as the default language and Japanese and French enabled.

```text
content/posts/sample/
├── index.md       # English (default)
├── index.ja.md    # Japanese
└── index.fr.md    # French
```

Use the keys from your site’s `languages` configuration. If Japanese is the default language, you can write the Japanese post in `index.md` and its English translation in `index.en.md`.

## Front matter example

Here are the main settings for this page. Compare `title` and `summary` with the header above and the [post list]({{< relref "/posts" >}}).

```yaml
---
title: "Creating a post with front matter"
date: 2026-12-22
draft: false
slug: "post-front-matter"
summary: "Create your first post and see which text appears under the title and in the post list."
description: "Create a post in Hugo Narrow and set its publication date, URL, summary, and tags in YAML."
tags: ["Hugo", "Markdown"]
categories: ["demo"]
series: ["Test"]
series_order: 1
---
```

## Front matter fields

| Field | Usage |
| --- | --- |
| `title` | The heading and the title in the post list. |
| `date` | The publication date and the order of recent posts. |
| `draft` | Setting this to `true` marks the post as a draft and excludes it from regular builds. |
| `slug` | The text used in the post URL. Set it to keep the URL stable when changing the title. |
| `summary` | The text below the title and in the post list. |
| `description` | The page description. [Social preview images]({{< relref "/posts/social-preview-images" >}}) also prefer this text. |
| `tags` | Keywords such as `["Hugo", "Markdown"]`. |
| `categories` | Topic groups such as `["demo"]`. |
| `series` | The series the post belongs to, such as `["Test"]`. |
| `series_order` | The numeric reading order. Set it on every post in the series. |
| `cover` | An image path such as `"cover.jpg"`. The image appears at the top of the post. List cards omit it. |
| `toc` | Set to `false` to hide the table of contents for this post. |
| `license` | Set a license string for this post or use `false` to hide it. |

## Set up a series

Use the same `series` name for every post in a series and set `series_order` to its position in the reading order. This page is the first installment, so it uses these values.

```yaml
series: ["Test"]
series_order: 1
```

The second installment, [Customize the homepage]({{< relref "/posts/homepage" >}}), keeps the same `series` name and sets `series_order: 2`.

**If even one post omits `series_order`, the entire series is sorted by publication date, oldest first.** Number every installment to specify a different reading order.

Once a series has at least two posts, dots at the top of each page show your position. Use the arrows to move between adjacent posts or select the dots to open the list and jump to any installment.

## Publish a post

Run this command from your site root to preview posts ready for publication.

```sh
hugo server
```

**To include drafts**, add `--buildDrafts`.

```sh
hugo server --buildDrafts
```

**To include future posts**, add `--buildFuture`.

```sh
hugo server --buildFuture
```

To publish, build the site with the following command and deploy the contents of the generated `public/` directory.

```sh
hugo
```
