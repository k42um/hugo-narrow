---
title: "Image Gallery"
date: 2024-01-16T22:30:00+08:00
draft: false
description: "Add photos in Markdown and compare three layouts using the same eight images."
tags: ["gallery"]
categories: ["gallery"]
series: ["Test"]
series_order: 5
cover: bundle.avif
gallery:
  enabled: true
  defaultLayout: justified
lightbox:
  enabled: true
---

## Where to put images

This article keeps the individual photo next to the post and the gallery photos in `assets/images/` so other posts can use them too.

| Use | File location | Path in Markdown |
| --- | --- | --- |
| One post | `content/posts/gallery/bundle.avif` | `bundle.avif` |
| Shared across the site | `assets/images/01.avif` | `/images/01.avif` |
| Serve without processing | `static/images/logo.png` | `/images/logo.png` |

Use just the filename for an image next to `index.md`. For shared images, start the path with `/` and omit `assets` or `static`.

## Display a single image

Describe the image in the square brackets for readers who cannot see it. Put the path in parentheses. To add a caption below the photo, follow the path with a space and the caption in double quotes.

**Syntax**

```markdown
![Mountain ridges layered in morning haze](bundle.avif "Photo by Daniel Leone")
```

**Result**

![Mountain ridges layered in morning haze](bundle.avif "Photo by Daniel Leone")

## Create a gallery

With galleries enabled, write two or more images in a row to group them into a gallery. Insert a paragraph or heading between images to separate them.

Select {{< icon name="layout" >}} in the example below to cycle through `justified`, `masonry`, and `grid` using the same photos.

**Syntax**

```markdown
![Rocky peaks in soft light](/images/01.avif "Photo by Tobias Rademacher")
![Mountains beneath a starry sky](/images/02.avif "Photo by Massimiliano Morosinotto")
![Peaks rising above clouds](/images/03.avif "Photo by Sascha Bosshard")
![A road through a foggy forest](/images/04.avif "Photo by Yusuf Evli")
![Conifers shrouded in mist](/images/05.avif "Photo by Jay Mantri")
![Red mushroom with white spots](/images/06.avif "Photo by Florian van Duyn")
![Trees reflected in a misty lake](/images/07.avif "Photo by Juan Davila")
![Golden light over a mountain valley](/images/08.avif "Photo by David Marcu")
```

**Result**

![Rocky peaks in soft light](/images/01.avif "Photo by Tobias Rademacher")
![Mountains beneath a starry sky](/images/02.avif "Photo by Massimiliano Morosinotto")
![Peaks rising above clouds](/images/03.avif "Photo by Sascha Bosshard")
![A road through a foggy forest](/images/04.avif "Photo by Yusuf Evli")
![Conifers shrouded in mist](/images/05.avif "Photo by Jay Mantri")
![Red mushroom with white spots](/images/06.avif "Photo by Florian van Duyn")
![Trees reflected in a misty lake](/images/07.avif "Photo by Juan Davila")
![Golden light over a mountain valley](/images/08.avif "Photo by David Marcu")

**Compare layouts**

| Layout | How it arranges photos |
| --- | --- |
| `justified` | Makes photos in each row the same height and adjusts their widths. |
| `masonry` | Stacks photos in equal-width columns while preserving their proportions. |
| `grid` | Places photos in equally sized cells. |

## Gallery settings

To enable galleries across your site, add the following to `config/_default/params.yaml`.

```yaml
gallery:
  enabled: true
  defaultLayout: justified
  gap: 10
  targetRowHeight: 200
  lastRowBehavior: center
  columns: 4
  columnWidth: 200
```

**Parameters**

| Field | Default | Usage |
| --- | --- | --- |
| `enabled` | `false` | Set to `true` to group consecutive images into galleries. |
| `defaultLayout` | `justified` | Choose the starting layout from the three options above. |
| `gap` | `10` | Space between photos in pixels. |
| `targetRowHeight` | `200` | Target row height in pixels for `justified`. |
| `lastRowBehavior` | `center` | Align the final row of `justified` to the `left`, `center`, or `right`, stretch it with `fill`, or omit it with `hide`. |
| `columns` | `4` | Column count for `masonry` and `grid`. Use `auto` to adapt to the available width. |
| `columnWidth` | `200` | Target column width in pixels when `columns` is `auto`. |

### Override settings for one post

To start a single post with a three-column grid, add these settings to its [front matter]({{< relref "/posts/post-front-matter" >}}). Fields you omit inherit the site settings.

```yaml
gallery:
  defaultLayout: grid
  columns: 3
```

## Lightbox

Click any photo above to enlarge it. Add this setting to `config/_default/params.yaml` for the entire site or to the front matter of an individual post.

```yaml
lightbox:
  enabled: true
```

Set `lightbox: false` to disable enlarged views while keeping the gallery layout.

## Image optimization

For JPEG and PNG images in a post folder or under `assets/`, Hugo generates WebP versions alongside the original format. These are the defaults for `config/_default/params.yaml`.

```yaml
image:
  webp: true
  quality: 82
```

Set `quality` from `1` to `100` to adjust WebP quality. Set `webp: false` to skip WebP generation. The AVIF photos in this article, files in `static/`, and remote images are excluded from WebP conversion.

Photos from [Unsplash](https://unsplash.com/). The gallery example was inspired by [LightGallery](https://www.lightgalleryjs.com/demos/thumbnails/).
