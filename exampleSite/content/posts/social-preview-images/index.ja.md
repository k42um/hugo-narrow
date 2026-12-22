---
title: "SNS共有用の画像（OGP）"
date: 2026-12-21
summary: "Open Graph と X カード用の画像を自動生成し、サイト全体や記事ごとにデザインを設定します。"
series: ["Test"]
series_order: 5
---

Hugo のビルド時に、Open Graph と X カード用の画像（1200 × 630 px、PNG）を自動生成します。[テーマの初期設定](https://github.com/k42um/hugo-narrow/blob/main/config/_default/params.yaml)は、サイトの `config/_default/params.yaml` で上書きできます。

```yaml
ogImage:
  style: wave
  color: mint
```

## スタイル

同じ記事を6種類のスタイルで表示した例です。配色はすべて `original` です。

| `frame` | `minimal` | `geometric` |
| :---: | :---: | :---: |
| ![青いグラデーションの額縁](og-frame.ja.png) | ![白地にサイト名とドメインを添えたカード](og-minimal.ja.png) | ![カラフルな幾何学模様](og-geometric.ja.png) |
| **`browser`** | **`wave`** | **`sticker`** |
| ![薄紫の背景にブラウザの窓](og-browser.ja.png) | ![黄緑の背景に紺色の波](og-wave.ja.png) | ![斜めの紙とスマイルステッカー](og-sticker.ja.png) |

## 設定項目

| 項目 | 初期値 | 説明 |
| --- | --- | --- |
| `enabled` | `true` | `false` で自動生成を無効にし、Hugo 標準のルールで画像を選びます。 |
| `style` | `frame` | 上の6種類からレイアウトを選びます。 |
| `color` | `original` | `original`、`blue`、`mint`、`orange`、`berry`、`mono` から選びます。 |
| `sections` | `mainSections` | 記事ごとの画像を作るセクションを指定します（例：`[posts, projects]`）。その他のページでは言語ごとに共通画像を使います。 |
| `icon` | サイト名の頭文字 | `assets/` からの相対パス（例：`images/logo.png`）。PNG、JPEG、WebP を正方形に切り抜きます。 |
| `preferCover` | `false` | `true` で自動生成よりも記事の `cover` を優先します。フロントマターの `images` が常に最優先です。 |

ページごとに変更するには、フロントマターに `ogImage: {style: wave, color: mint}` のように記述します。`ogImage: false` でそのページだけ自動生成を無効にできます。

記事の説明文には `description` を優先し、空の場合は Hugo の `summary`（本文からの自動要約を含む）を使います。どちらも空の場合は説明文を表示しません。

記事タイトルは最大3行、説明文は最大2行です。同梱フォントは日本語とラテン文字に対応しています。一部の絵文字やその他の文字は表示できない場合があります。
