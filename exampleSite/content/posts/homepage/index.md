---
title: "Customize the homepage"
date: 2026-12-22
slug: "homepage"
summary: "Set up your profile and social links, then arrange recent posts and featured projects in the order you want."
series: ["Test"]
series_order: 2
---

Use `author` for the profile on your [homepage]({{< relref "/" >}}) and `home` to choose which sections appear and in what order. You can set both in `config/_default/params.yaml`.

## Profile and social links

```yaml
author:
  name: "Hugo Narrow"
  title: "A Clean and Minimal Hugo Theme"
  description: "Focused on content and user experience."
  avatar: "/images/avatar.svg"
  social:
    - name: "GitHub"
      url: "https://github.com/k42um/hugo-narrow"
      icon: "github"
    - name: "X"
      url: "https://x.com/username"
      icon: "x"
    - name: "Email"
      url: "mailto:hello@example.com"
      icon: "email"
```

| Field | What appears on the page |
| --- | --- |
| `name` | Your display name. Defaults to the site title. |
| `title` | A tagline below your name. |
| `description` | A short introduction below the tagline. |
| `avatar` | Place the image in your site’s `static/` directory. For `static/images/avatar.svg`, set `avatar` to `/images/avatar.svg`. Omit the field to show the first character of your name. |
| `social` | Links below your introduction, in the order you list them. |

### Add a link

Each entry in `social` uses `name` for the label, `url` for the destination, and `icon` for the icon name. For example, use `github` for `assets/icons/github.svg`.

For a text-only link to a personal website, omit `icon`.

```yaml
    - name: "Portfolio"
      url: "https://example.com/"
```

### Common icons

| Icon | Use | `icon` value |
| :---: | --- | --- |
| {{< icon name="github" >}} | GitHub | `github` |
| {{< icon name="x" >}} | X | `x` |
| {{< icon name="linkedin" >}} | LinkedIn | `linkedin` |
| {{< icon name="youtube" >}} | YouTube | `youtube` |
| {{< icon name="email" >}} | Email | `email` |
| {{< icon name="rss" >}} | RSS | `rss` |

[Browse all icons](https://github.com/k42um/hugo-narrow/tree/main/assets/icons)

### Customize the profile by language

**If the homepage Markdown file defines `author` in its front matter, Hugo Narrow uses that profile. Otherwise, it uses `author` from `params.yaml`.**

Suppose English is the default language and you want a different tagline in Japanese. First, set the shared profile in `config/_default/params.yaml`.

```yaml
author:
  name: "Haru"
  title: "Web designer"
  avatar: "/images/avatar.svg"
```

Leave `author` out of `content/_index.md`. The English homepage will display “Web designer.”

For Japanese, put `author` between the `---` lines at the top of `content/_index.ja.md`.

```markdown
---
title: "ホーム"
author:
  name: "Haru"
  title: "ウェブデザイナー"
  avatar: "/images/avatar.svg"
---
```

The Japanese homepage now displays “ウェブデザイナー”. **The entire `author` block is replaced.** If you specify only `title`, the Japanese profile won’t inherit `name`, `avatar`, or `social` from the shared settings. Copy the full `author` block and edit only the fields you want to change.

## Choose and order sections

List sections from top to bottom in `home.contentOrder` in `config/_default/params.yaml`. This example places a custom introduction immediately below the profile.

```yaml
home:
  recentPostsCount: 3
  contentOrder:
    - author-section
    - page-content
    - recent-posts
    - featured-projects
```

| Value | What appears on the page |
| --- | --- |
| `author-section` | Profile and social links |
| `page-content` | Markdown body of the homepage |
| `recent-posts` | Recent posts |
| `featured-projects` | Featured projects |

Remove a section from the list to hide it. Omitting `contentOrder` or leaving it empty restores the default order of profile, recent posts, and featured projects.

## Recent posts

In the example above, `recentPostsCount: 3` shows up to three recent posts. Choose which sections to include with `mainSections` in `config/_default/hugo.yaml`.

```yaml
mainSections: ["posts"]
```

To include both `content/posts/` and `content/news/`, use `mainSections: ["posts", "news"]`. The “View all” link points to the first section, `posts`.

## Featured projects

Set `featured: true` in the front matter of projects under `content/projects/`. The homepage displays up to four featured projects.

## Add text to the homepage

Write Markdown below the closing `---` of the front matter in `content/_index.md`. For the Japanese version, use `content/_index.ja.md`.

```markdown
## About this site

I write about weekend projects and what I learn while building them.
```

The heading and paragraph appear wherever you put `page-content` in `contentOrder`.
