---
title: "ショートコードの使い方"
date: 2025-12-26
draft: false
description: "Hugo Narrow で使えるショートコードの一覧と使い方を紹介します。"
tags: ["shortcode"]
categories: ["shortcode"]
series: ["Test"]
series_order: 3
---

Hugo Narrow で使えるショートコードを、記述例とともに紹介します。

## Hugo 標準のショートコード

Hugo には[標準のショートコード](https://gohugo.io/shortcodes/)が用意されています。仕様は予告なく変わることがあるため、詳しい使い方は公式ドキュメントを参照してください。

標準のショートコードには次のものがあります。

- Details
- Figure
- Gist
- Highlight
- Instagram
- Param
- QR
- Ref
- Relref
- Vimeo
- X
- YouTube

---

## テーマ独自のショートコード

### アイコン

テーマのアイコンライブラリから SVG アイコンを表示します。

```markdown
{{</* icon name="heart" */>}}
{{</* icon name="github" size="lg" */>}}
{{</* icon name="sun" size="xl" class="text-primary" */>}}
```

**表示例**

{{< icon name="heart" >}} {{< icon name="github" size="lg" >}} {{< icon name="sun" size="xl" class="text-primary" >}}

**パラメーター**

- `name` はアイコン名です（必須）。`assets/icons/` で一覧を確認できます。独自のアイコンもここに置きます。
- `size` は `xs`、`sm`、`md`（既定）、`lg`、`xl`、`2xl` から選びます。
- `class` に CSS クラスを指定すると、色などを変更できます。

### ボタン

テーマの配色に合わせたボタンを作成します。

```markdown
{{</* button text="詳しく見る" url="/about" */>}}
{{</* button text="GitHub" url="https://github.com" icon="github" target="_self" */>}}
{{</* button text="ダウンロード" url="/download" variant="outline" size="lg" */>}}
```

**表示例**

{{< button text="メイン" url="#" />}}{{< button text="サブ" url="#" variant="secondary" />}}{{< button text="枠線" url="#" variant="outline" />}}

{{< button text="小" url="#" size="sm" />}}{{< button text="中" url="#" size="md" />}}{{< button text="大" url="#" size="lg" />}}

{{< button text="アイコン付き" url="#" icon="github" />}}{{< button text="外部リンク" url="https://github.com" icon="external-link" target="_self" />}}

**パラメーター**

- `text` はボタンの表示名です。開始タグと終了タグの間に本文を書く場合は省略できます。
- `url` にリンク先を指定します（任意）。
- `variant` は `primary`（既定）、`secondary`、`outline` から選びます。
- `size` は `sm`、`md`（既定）、`lg` から選びます。
- `icon` にテーマのアイコン名を指定します。
- `target` は同じタブで開く `_self`（既定）と、新しいタブで開く `_blank` から選びます。
- `rel` はリンク先との関係を表します。`_blank` で `rel` を省略した場合は `noopener noreferrer` が自動的に追加されます。

### リンクカード

サイトのアイコンを添えたリンクカードを表示します。

```markdown
{{</* link title="Google" description="世界最大の検索エンジンです。" url="https://google.com" icon="https://google.com/favicon.ico" */>}}
```

**表示例**

{{< link title="Google" description="世界最大の検索エンジンです。" url="https://google.com" icon="https://google.com/favicon.ico" >}}

### Bilibili

Bilibili の動画を埋め込みます。

```markdown
{{</* bilibili BV_ID */>}}
{{</* bilibili AV_ID PART_NUMBER */>}}
```

### Tencent Video

```markdown
{{</* tencent VIDEO_ID */>}}
```
