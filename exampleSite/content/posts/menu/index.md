---
title: "Configure the menu"
date: 2026-12-23T00:00:00+09:00
slug: "menu"
summary: "Add links to the menu and group related pages under a shared heading."
series: ["Test"]
series_order: 3
---

## Configure the hamburger menu

Select the three-line button (☰) in the dock to show the links listed under `main` in `config/_default/menus.yaml`. Use `pageRef` for pages on your site and `url` for direct links, such as external websites or RSS feeds.

**To group links, set each child’s `parent` to the parent entry’s `name`.** You can choose any group name. This example groups Categories and Tags under the heading More.

```yaml
main:
  - name: Posts
    pageRef: /posts
    weight: 10
    params:
      icon: posts

  - name: GitHub
    url: https://github.com/k42um/hugo-narrow
    weight: 15
    params:
      icon: github

  - name: Archives
    pageRef: /archives
    weight: 20
    params:
      icon: archive

  - name: More
    weight: 30

  - name: Categories
    parent: More
    pageRef: /categories
    weight: 1
    params:
      icon: categories

  - name: Tags
    parent: More
    pageRef: /tags
    weight: 2
    params:
      icon: tags
```

### Preview

![The open hamburger menu lists Posts, GitHub, and Archives, followed by Categories and Tags under More.](menu.png)

Give each group a distinct name. Links without a `parent` appear both in the Menu section of the hamburger menu and in the **menu bar at the top of the page**. Group headings and their links appear only in the hamburger menu.

## Menu fields

| Field | Usage |
| --- | --- |
| `name` | The label for a link or group. |
| `pageRef` | A page on your site, such as `/posts`. The link follows the current language. |
| `url` | Use this instead of `pageRef` to specify a direct URL, such as an external site or RSS feed. |
| `weight` | The order within a group. Lower numbers come first, so `10` precedes `20`. |
| `parent` | Set this to the parent entry’s `name` to group the link. |
| `params.icon` | The [icon name]({{< relref "/posts/homepage" >}}#common-icons) next to the link. Put `icon` under `params`. |

## Customize the menu by language

If English is the default language, use `config/_default/menus.yaml` for English and `config/_default/menus.ja.yaml` for Japanese. Translate the labels but keep `pageRef: /posts` for the post list in both files.
