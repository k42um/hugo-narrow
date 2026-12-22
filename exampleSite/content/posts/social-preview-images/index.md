---
title: "Social preview images"
date: 2026-12-21
summary: "Compare six Open Graph and X card styles and customize previews for your site or individual pages."
series: ["Test"]
series_order: 5
---

Hugo automatically generates 1200 × 630 PNGs for Open Graph and X cards. Override the [theme defaults](https://github.com/k42um/hugo-narrow/blob/main/config/_default/params.yaml) in your site’s `config/_default/params.yaml` to customize the cards.

```yaml
ogImage:
  style: wave
  color: mint
```

## Styles

The same article in all six styles, each using its `original` palette.

| `frame` | `minimal` | `geometric` |
| :---: | :---: | :---: |
| ![Blue gradient frame](og-frame.png) | ![White card with a site signature](og-minimal.png) | ![Colorful geometric shapes](og-geometric.png) |
| **`browser`** | **`wave`** | **`sticker`** |
| ![Browser window on lavender](og-browser.png) | ![Indigo waves on lime](og-wave.png) | ![Tilted paper with a smiley sticker](og-sticker.png) |

## Settings

| Option | Default | Behavior |
| --- | --- | --- |
| `enabled` | `true` | Generate cards with Hugo alone. When disabled, Hugo uses its usual image fallbacks. |
| `style` | `frame` | Choose a layout from the gallery above. |
| `color` | `original` | Choose `original`, `blue`, `mint`, `orange`, `berry`, or `mono`. |
| `sections` | `mainSections` | Use article titles and descriptions in these sections, e.g. `[posts, projects]`. Other pages share a localized site card. |
| `icon` | Site initial | Path under `assets/`, e.g. `images/logo.png`. Hugo crops PNG, JPEG, or WebP icons to a square. |
| `preferCover` | `false` | Use the page’s `cover` before generating a card. Front matter `images` always takes priority. |

Override a page in front matter with `ogImage: {style: wave, color: mint}` or turn generation off with `ogImage: false`.

Article cards use `description` first, then Hugo’s `summary` (including automatic summaries). If both are empty, the description is omitted.

Cards fit up to three title lines and two description lines. The bundled fonts cover Japanese and Latin text. Some emoji and other scripts may lack glyphs.
