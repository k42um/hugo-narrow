![Hugo Narrow のプレビュー](images/screenshot.png)

# Hugo Narrow

**[English](README.md)** · **[GitHub](https://github.com/k42um/hugo-narrow)** · **[デモ](https://k42um.github.io/hugo-narrow/ja/)** · **[設定例](exampleSite/config/_default/)**

tom2almighty 氏の Hugo Narrow をベースにした Hugo テーマです。画面上部に固定されるナビゲーションバーとライト・ダークモードを備え、日本語と英語のサンプルサイトを同梱しています。

2.x への移行手順は [2.0.0 のリリースノート](.github/release-notes/v2.0.0.md) をご覧ください。

## 開発環境

テーマの開発には Hugo 0.169.0 以上、Go 1.26 以上（`gotmplfmt` 用）、Node.js 18 以上、pnpm 10 が必要です。

テーマのルートディレクトリで次のコマンドを実行します。

```bash
go install github.com/gohugoio/gotmplfmt@v0.5.0
pnpm install
pnpm run dev:parallel
```

[サンプルサイト](exampleSite/)のプレビュー用サーバーが起動し、Tailwind CSS の変更も自動で反映されます。

## ビルドとデプロイ

| コマンド | 処理内容 |
| --- | --- |
| `pnpm run build` | Tailwind CSS をコンパイルし、サンプルサイトを圧縮して `exampleSite/public/` に出力します。 |
| `pnpm run check` | テンプレートと JavaScript の書式を確認し、本番用ビルドを実行します。 |
| `pnpm run compile` | Hugo を起動せずに `assets/css/compiled.css` を再生成します。 |

デモを公開するには、`exampleSite/public/` の中身をデプロイします。テンプレートで Tailwind のクラスを変更した場合は、再生成した `assets/css/compiled.css` も一緒にコミットしてください。

## ライセンス

テーマのライセンスは [AGPL-3.0](LICENSE) です。

同梱フォントの [Inter](assets/og/fonts/inter-OFL.txt)、[Noto Sans JP](assets/og/fonts/notosansjp-OFL.txt)、[BIZ UDPゴシック](assets/og/fonts/bizudpgothic-OFL.txt) には SIL Open Font License 1.1 が適用されます。
