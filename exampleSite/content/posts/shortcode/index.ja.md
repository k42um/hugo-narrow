---
title: "ショートコードの使い方"
date: 2025-12-26
draft: false
description: "アイコンやボタンを記事に追加する方法を紹介します。"
tags: ["shortcode"]
categories: ["shortcode"]
series: ["Test"]
series_order: 3
---

ショートコードを使えば、Markdown の本文からテーマの部品を呼び出せます。

## Hugo 標準のショートコード

動画や画像を埋め込む方法は [Hugo のドキュメント](https://gohugo.io/shortcodes/) にまとまっています。

## テーマ独自のショートコード

### アイコン

`{{</* icon name="heart" */>}}` と書くと、ハートのアイコンが表示されます。

{{< icon name="heart" >}} {{< icon name="github" size="lg" >}} {{< icon name="sun" size="xl" class="text-primary" >}}

### ボタン

`text` に表示名、`url` に移動先を指定します。

{{< button text="このサイトについて" url="../../about/" />}}
{{< button text="記事を読む" url="../" variant="outline" />}}

### リンクカード

{{< link title="Hugo" description="静的サイトジェネレーターの公式サイト" url="https://gohugo.io/" >}}

### 動画

Bilibili では `{{</* bilibili BV_ID */>}}`、Tencent Video では `{{</* tencent VIDEO_ID */>}}` の ID を動画に合わせて置き換えます。
