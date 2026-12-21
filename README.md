<img src="images/screenshot.png" />

# Hugo Narrow

**[GitHub](https://github.com/k42um/hugo-narrow)** · **[Demo](https://k42um.github.io/hugo-narrow/)** · **[Example configuration](exampleSite/config/_default/)**

This fork of Hugo Narrow by tom2almighty includes a sticky top navigation bar, light and dark modes, and an English and Japanese example site.

See the [2.0.0 release notes](.github/release-notes/v2.0.0.md) for migration details.

## Development environment

- Hugo 0.169.0 or newer
- Go 1.26 or newer (for `gotmplfmt`)
- Node.js 18 or newer
- pnpm 10

```bash
go install github.com/gohugoio/gotmplfmt@v0.5.0
pnpm install
pnpm run dev:parallel
```

`dev:parallel` runs the Tailwind watcher and the Hugo server together. Run `pnpm run compile` after changing Tailwind classes if you use plain `hugo server`.

## Build and deploy

```bash
pnpm run check   # format check + production build
pnpm run build   # compile assets/css/compiled.css, then hugo --minify
```

The example site is built into `exampleSite/public`. When packaging the theme, ship the regenerated `assets/css/compiled.css`; Hugo only fingerprints and minifies it. The theme has no Nginx or container configuration; mount it in a Hugo site or serve the static output from your own runtime.

## License

AGPL-3.0. See [LICENSE](LICENSE).
