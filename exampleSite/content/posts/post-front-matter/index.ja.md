---
title: "記事の作成とフロントマター"
date: 2026-12-22
draft: false
slug: "post-front-matter"
summary: "最初の記事を作り、タイトルの下や記事一覧にどの文章が表示されるかを確認します。"
description: "Hugo Narrow で記事を作成し、公開日、URL、概要、タグを YAML で設定する手順です。"
tags: ["Hugo", "Markdown"]
categories: ["demo"]
series: ["Test"]
series_order: 1
aliases:
  - "/posts/連載の基本/"
  - "/posts/連載の順序を管理する/"
---

## 記事の作成

Hugo サイトのルートで次のコマンドを実行します。

```sh
hugo new content posts/sample/index.md
```

生成された `content/posts/sample/index.md` を開きます。ファイルの先頭で `---` に囲まれた部分が **フロントマター** です。ここにタイトルや公開日などを YAML で設定し、閉じの `---` の下に [Markdown で本文を書きます]({{< relref "/projects/markdown-test" >}})。

## 多言語対応とファイル名

**日本語版は `index.ja.md` のように、拡張子の前に言語コードを付けます。** 翻訳記事は同じフォルダにまとめます。例えば、英語を既定の言語とし、日本語とフランス語を有効にしたサイトでは、次のように配置します。

```text
content/posts/sample/
├── index.md       # 英語（既定言語）
├── index.ja.md    # 日本語
└── index.fr.md    # フランス語
```

言語コードはサイトの `languages` に設定したキーと合わせます。日本語が既定の言語なら、日本語の記事を `index.md` に、英語の翻訳を `index.en.md` に書けます。

## フロントマターの記述例

このページの主な設定です。`title` と `summary` がページ上部と[記事一覧]({{< relref "/posts" >}})でどう表示されるか、見比べてみてください。

```yaml
---
title: "記事の作成とフロントマター"
date: 2026-12-22
draft: false
slug: "post-front-matter"
summary: "最初の記事を作り、タイトルの下や記事一覧にどの文章が表示されるかを確認します。"
description: "Hugo Narrow で記事を作成し、公開日、URL、概要、タグを YAML で設定する手順です。"
tags: ["Hugo", "Markdown"]
categories: ["demo"]
series: ["Test"]
series_order: 1
---
```

## パラメーター一覧

| 項目 | 使い方 |
| --- | --- |
| `title` | 記事の見出しと一覧に表示するタイトルです。 |
| `date` | 公開日と新着順の並びに使います。 |
| `draft` | `true` にすると下書きとなり、通常のビルドから除外されます。 |
| `slug` | 記事の URL に使う文字列です。指定するとタイトルを変えても URL を維持できます。 |
| `summary` | タイトルの下と記事一覧に表示する概要です。 |
| `description` | ページの説明文です。[SNS 共有画像]({{< relref "/posts/social-preview-images" >}})の説明にも優先して使います。 |
| `tags` | キーワードを `["Hugo", "Markdown"]` のように指定します。 |
| `categories` | 記事の分類を `["demo"]` のように指定します。 |
| `series` | 所属する連載を `["Test"]` のように指定します。 |
| `series_order` | 連載で読む順番を数値で指定します。すべての回に設定してください。 |
| `cover` | `"cover.jpg"` など、記事上部に表示する画像のパスです。一覧のカードには表示されません。 |
| `toc` | `false` にするとこの記事の目次を非表示にします。 |
| `license` | 文字列で記事のライセンスを指定します。`false` で表示を隠せます。 |

## 連載の設定

同じ連載に含める記事には、共通の `series` と、読む順番を示す `series_order` を指定します。このページは第1回なので、次のように設定しています。

```yaml
series: ["Test"]
series_order: 1
```

第2回の[トップページのカスタマイズ]({{< relref "/posts/homepage" >}})では、`series` はそのままで `series_order: 2` にします。

**1記事でも `series_order` を省略すると、連載全体が公開日の古い順に並びます。** 公開日と異なる順番で読んでほしい場合は、すべての回に番号を付けてください。

連載が2記事以上になると、ページ上部に現在の位置を示す丸印と前後の記事に移動する矢印が表示されます。丸印を押すと、一覧から読みたい回を選べます。

## 記事の公開方法

公開対象の記事をプレビューするには、サイトのルートで次のコマンドを実行します。

```sh
hugo server
```

**下書きも含める場合**は、`--buildDrafts` を付けます。

```sh
hugo server --buildDrafts
```

**未来の日付の記事も含める場合**は、`--buildFuture` を付けます。

```sh
hugo server --buildFuture
```

公開時は次のコマンドでサイトをビルドし、生成された `public/` の内容をデプロイします。

```sh
hugo
```
