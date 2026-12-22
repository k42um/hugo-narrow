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

## License

AGPL-3.0. See [LICENSE](LICENSE).

The bundled [Inter](assets/og/fonts/inter-OFL.txt), [Noto Sans JP](assets/og/fonts/notosansjp-OFL.txt), and [BIZ UDPGothic](assets/og/fonts/bizudpgothic-OFL.txt) fonts are distributed under the SIL Open Font License 1.1.
