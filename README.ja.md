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

## SNS共有用の画像（OGP）

Hugo のビルド時に、Open Graph と X カード用の画像（1200 × 630 px、PNG）を自動生成します。[テーマの初期設定](config/_default/params.yaml)は、サイトの `config/_default/params.yaml` で上書きできます。

```yaml
ogImage:
  style: wave
  color: mint
```

### スタイル

同じ記事を6種類のスタイルで表示した例です。配色はすべて `original` です。

| `frame` | `minimal` | `geometric` |
| :---: | :---: | :---: |
| ![青いグラデーションの額縁](images/og-frame.ja.png) | ![白地にサイト名とドメインを添えたカード](images/og-minimal.ja.png) | ![カラフルな幾何学模様](images/og-geometric.ja.png) |
| **`browser`** | **`wave`** | **`sticker`** |
| ![薄紫の背景にブラウザの窓](images/og-browser.ja.png) | ![黄緑の背景に紺色の波](images/og-wave.ja.png) | ![斜めの紙とスマイルステッカー](images/og-sticker.ja.png) |

### 設定項目

| 項目 | 初期値 | 説明 |
| --- | --- | --- |
| `enabled` | `true` | `false` で自動生成を無効にし、 Hugo 標準のルールで画像を選びます。 |
| `style` | `frame` | 上の6種類からレイアウトを選びます。 |
| `color` | `original` | `original`、`blue`、`mint`、`orange`、`berry`、`mono` から選びます。 |
| `sections` | `mainSections` | 記事ごとの画像を作るセクションを指定します（例：`[posts, projects]`）。その他のページでは言語ごとに共通画像を使います。 |
| `icon` | サイト名の頭文字 | `assets/` からの相対パス（例：`images/logo.png`）。PNG、JPEG、WebP を正方形に切り抜きます。 |
| `preferCover` | `false` | `true` で自動生成よりも記事の `cover` を優先します。フロントマターの `images` が常に最優先です。 |

ページごとに変更するには、フロントマターに `ogImage: {style: wave, color: mint}` のように記述します。`ogImage: false` でそのページだけ自動生成を無効にできます。

記事の説明文には `description` を優先し、空の場合は Hugo の `summary`（本文からの自動要約を含む）を使います。どちらも空の場合は説明文を表示しません。

記事タイトルは最大3行、説明文は最大2行です。同梱フォントは日本語とラテン文字に対応しています。一部の絵文字やその他の文字は表示できない場合があります。

## ライセンス

テーマのライセンスは [AGPL-3.0](LICENSE) です。

同梱フォントの [Inter](assets/og/fonts/inter-OFL.txt)、[Noto Sans JP](assets/og/fonts/notosansjp-OFL.txt)、[BIZ UDPゴシック](assets/og/fonts/bizudpgothic-OFL.txt) には SIL Open Font License 1.1 が適用されます。
