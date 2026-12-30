---
title: "Shortcodes"
date: 2025-12-26
draft: false
description: "Compare the syntax and rendered examples for icons, buttons, link cards, and tabs."
tags: ["shortcode"]
categories: ["shortcode"]
series: ["Test"]
series_order: 4
---

Hugo shortcodes insert components into Markdown. Copy a snippet from any example and paste it where you want the component to appear in your post.

## Icons

**Syntax**

```markdown
{{</* icon name="heart" */>}} {{</* icon name="github" size="lg" */>}} {{</* icon name="sun" size="xl" class="text-primary" */>}}
```

**Result**

{{< icon name="heart" >}} {{< icon name="github" size="lg" >}} {{< icon name="sun" size="xl" class="text-primary" >}}

**Parameters**

| Field | Usage |
| --- | --- |
| `name` | Choose a file from the [icon list](https://github.com/k42um/hugo-narrow/tree/main/assets/icons) and omit `.svg`. |
| `size` | Choose one of the six sizes below. Defaults to `md`. |
| `class` | Apply a CSS class such as `text-primary` to change the appearance. |

| `xs` | `sm` | `md` | `lg` | `xl` | `2xl` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| {{< icon name="heart" size="xs" >}} | {{< icon name="heart" size="sm" >}} | {{< icon name="heart" size="md" >}} | {{< icon name="heart" size="lg" >}} | {{< icon name="heart" size="xl" >}} | {{< icon name="heart" size="2xl" >}} |

## Buttons

### Styles

**Syntax**

```markdown
{{</* button text="primary" variant="primary" /*/>}}
{{</* button text="secondary" variant="secondary" /*/>}}
{{</* button text="outline" variant="outline" /*/>}}
```

**Result**

{{< button text="primary" variant="primary" />}}
{{< button text="secondary" variant="secondary" />}}
{{< button text="outline" variant="outline" />}}

### Sizes

**Syntax**

```markdown
{{</* button text="sm" size="sm" /*/>}}
{{</* button text="md" size="md" /*/>}}
{{</* button text="lg" size="lg" /*/>}}
```

**Result**

{{< button text="sm" size="sm" />}}
{{< button text="md" size="md" />}}
{{< button text="lg" size="lg" />}}

### With an icon

**Syntax**

```markdown
{{</* button text="GitHub" url="https://github.com/k42um/hugo-narrow" icon="github" target="_blank" /*/>}}
```

**Result**

{{< button text="GitHub" url="https://github.com/k42um/hugo-narrow" icon="github" target="_blank" />}}

**Parameters**

| Field | Usage |
| --- | --- |
| `text` | The button label. You can also put it between opening and closing tags. |
| `url` | The destination. The style and size examples omit it, so clicking them does not navigate. |
| `variant` | Use `primary` (default), `secondary`, `outline`, or a background color such as `#2563eb`. |
| `size` | Choose `sm`, `md` (default), or `lg`. |
| `icon` | The icon to the left of the label. |
| `target` | Use `_self` (default) for the current tab or `_blank` for a new tab. |
| `rel` | The link relationship for `target="_blank"`. Defaults to `noopener noreferrer`. |

## Link cards

**Syntax**

```markdown
{{</* link title="Hugo Narrow"
    url="https://github.com/k42um/hugo-narrow"
    description="Theme source code and setup instructions"
    icon="github" */>}}
```

**Result**

{{< link title="Hugo Narrow"
    url="https://github.com/k42um/hugo-narrow"
    description="Theme source code and setup instructions"
    icon="github" >}}

**Parameters**

| Field | Usage |
| --- | --- |
| `title` | The card heading. |
| `url` | The destination, which opens in a new tab. |
| `description` | The text below the heading. |
| `icon` | Use a theme icon name, an image path, or an image URL. |
| `group` | To display several cards, use a group name from `data/links.yaml` in place of `title` and `url`. |

## Tabs

Wrap the group in `tabs` and add one `tab` for each panel. Each panel accepts Markdown.

**Syntax**

````markdown
{{</* tabs */>}}
{{</* tab label="Preview" */>}}
```sh
hugo server
```
{{</* /tab */>}}
{{</* tab label="Build" */>}}
```sh
hugo
```
{{</* /tab */>}}
{{</* /tabs */>}}
````

**Result**

{{< tabs >}}
{{< tab label="Preview" >}}
```sh
hugo server
```
{{< /tab >}}
{{< tab label="Build" >}}
```sh
hugo
```
{{< /tab >}}
{{< /tabs >}}

**Parameters**

| Field | Usage |
| --- | --- |
| `label` | The tab name. Omit both `label` and `lang` for numbered labels such as `Tab 1` and `Tab 2`. |
| `lang` | When `label` is absent, the tab shows the language in capital letters. For example, `lang="html"` produces `HTML`. |

## Built-in Hugo shortcodes

See the [Hugo documentation](https://gohugo.io/shortcodes/) for built-in shortcodes such as video embeds.
