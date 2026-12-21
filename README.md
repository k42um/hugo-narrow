![Hugo Narrow theme preview](images/screenshot.png)

# Hugo Narrow

**[日本語版](README.ja.md)** · **[GitHub](https://github.com/k42um/hugo-narrow)** · **[Demo](https://k42um.github.io/hugo-narrow/)** · **[Example configuration](exampleSite/config/_default/)**

This fork of Hugo Narrow by tom2almighty includes a sticky top navigation bar, light and dark modes, and an English and Japanese example site.

See the [2.0.0 release notes](.github/release-notes/v2.0.0.md) for migration details.

## Development environment

Install Hugo 0.169.0+, Go 1.26+ (for `gotmplfmt`), Node.js 18+, and pnpm 10.

```bash
go install github.com/gohugoio/gotmplfmt@v0.5.0
pnpm install
pnpm run dev:parallel
```

Run these commands from the theme root. The development server previews [exampleSite](exampleSite/) and watches for Tailwind changes.

## Build and deploy

| Command | Result |
| --- | --- |
| `pnpm run build` | Compiles Tailwind and builds the minified example site in `exampleSite/public/`. |
| `pnpm run check` | Checks template and JavaScript formatting, then runs the production build. |
| `pnpm run compile` | Rebuilds `assets/css/compiled.css` without starting Hugo. |

Deploy the contents of `exampleSite/public/` to serve the demo. When changing Tailwind classes, commit the regenerated `assets/css/compiled.css` with your templates.

## Social preview images

Hugo automatically generates 1200 × 630 PNGs for Open Graph and X cards. Override the [theme defaults](config/_default/params.yaml) in your site’s `config/_default/params.yaml` to customize the cards.

```yaml
ogImage:
  style: wave
  color: mint
```

### Styles

The same article in all six styles, each using its `original` palette.

| `frame` | `minimal` | `geometric` |
| :---: | :---: | :---: |
| ![Blue gradient frame](images/og-frame.png) | ![White card with a site signature](images/og-minimal.png) | ![Colorful geometric shapes](images/og-geometric.png) |
| **`browser`** | **`wave`** | **`sticker`** |
| ![Browser window on lavender](images/og-browser.png) | ![Indigo waves on lime](images/og-wave.png) | ![Tilted paper with a smiley sticker](images/og-sticker.png) |

### Settings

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

## License

AGPL-3.0. See [LICENSE](LICENSE).

The bundled [Inter](assets/og/fonts/inter-OFL.txt), [Noto Sans JP](assets/og/fonts/notosansjp-OFL.txt), and [BIZ UDPGothic](assets/og/fonts/bizudpgothic-OFL.txt) fonts are distributed under the SIL Open Font License 1.1.
