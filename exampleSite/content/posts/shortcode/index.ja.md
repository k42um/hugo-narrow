---
title: "ショートコードの使い方"
date: 2025-12-26
draft: false
description: "アイコン、ボタン、リンクカード、タブの書き方と表示例を紹介します。"
tags: ["shortcode"]
categories: ["shortcode"]
series: ["Test"]
series_order: 4
---

ショートコードは、Markdown の本文に部品を挿入するための Hugo の記法です。各例の「書き方」をコピーして、記事の表示したい位置に貼り付けてください。

## アイコン

**書き方**

```markdown
{{</* icon name="heart" */>}} {{</* icon name="github" size="lg" */>}} {{</* icon name="sun" size="xl" class="text-primary" */>}}
```

**表示結果**

{{< icon name="heart" >}} {{< icon name="github" size="lg" >}} {{< icon name="sun" size="xl" class="text-primary" >}}

**パラメーター**

| 項目 | 使い方 |
| --- | --- |
| `name` | [アイコン一覧](https://github.com/k42um/hugo-narrow/tree/main/assets/icons)からファイル名の `.svg` を除いて指定します。 |
| `size` | 下の6種類から選びます。既定値は `md` です。 |
| `class` | `text-primary` などの CSS クラスで色や見た目を変えます。 |

| `xs` | `sm` | `md` | `lg` | `xl` | `2xl` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| {{< icon name="heart" size="xs" >}} | {{< icon name="heart" size="sm" >}} | {{< icon name="heart" size="md" >}} | {{< icon name="heart" size="lg" >}} | {{< icon name="heart" size="xl" >}} | {{< icon name="heart" size="2xl" >}} |

## ボタン

### デザイン

**書き方**

```markdown
{{</* button text="primary" variant="primary" /*/>}}
{{</* button text="secondary" variant="secondary" /*/>}}
{{</* button text="outline" variant="outline" /*/>}}
```

**表示結果**

{{< button text="primary" variant="primary" />}}
{{< button text="secondary" variant="secondary" />}}
{{< button text="outline" variant="outline" />}}

### サイズ

**書き方**

```markdown
{{</* button text="sm" size="sm" /*/>}}
{{</* button text="md" size="md" /*/>}}
{{</* button text="lg" size="lg" /*/>}}
```

**表示結果**

{{< button text="sm" size="sm" />}}
{{< button text="md" size="md" />}}
{{< button text="lg" size="lg" />}}

### アイコン付き

**書き方**

```markdown
{{</* button text="GitHub" url="https://github.com/k42um/hugo-narrow" icon="github" target="_blank" /*/>}}
```

**表示結果**

{{< button text="GitHub" url="https://github.com/k42um/hugo-narrow" icon="github" target="_blank" />}}

**パラメーター**

| 項目 | 使い方 |
| --- | --- |
| `text` | ボタンの表示名です。開始タグと終了タグの間に書くこともできます。 |
| `url` | リンク先です。省略すると、上のデザインやサイズの例のようにクリックしても移動しません。 |
| `variant` | `primary`（既定）、`secondary`、`outline` または `#2563eb` のような背景色を指定します。 |
| `size` | `sm`、`md`（既定）、`lg` から選びます。 |
| `icon` | 表示名の左に置くアイコンの名前です。 |
| `target` | `_self`（既定）は同じタブ、`_blank` は新しいタブで開きます。 |
| `rel` | `target="_blank"` のときのリンク先との関係です。省略時は `noopener noreferrer` です。 |

## リンクカード

**書き方**

```markdown
{{</* link title="Hugo Narrow"
    url="https://github.com/k42um/hugo-narrow"
    description="テーマのソースコードと導入手順"
    icon="github" */>}}
```

**表示結果**

{{< link title="Hugo Narrow"
    url="https://github.com/k42um/hugo-narrow"
    description="テーマのソースコードと導入手順"
    icon="github" >}}

**パラメーター**

| 項目 | 使い方 |
| --- | --- |
| `title` | カードの見出しです。 |
| `url` | 新しいタブで開くリンク先です。 |
| `description` | 見出しの下に表示する説明文です。 |
| `icon` | テーマのアイコン名、画像のパス、または画像の URL を指定します。 |
| `group` | 複数のカードをまとめて表示する場合は、`title` と `url` の代わりに `data/links.yaml` のグループ名を指定します。 |

## タブ

`tabs` で全体を囲み、切り替えたい内容ごとに `tab` を一つずつ書きます。各タブの中では Markdown を使えます。

**書き方**

````markdown
{{</* tabs */>}}
{{</* tab label="プレビュー" */>}}
```sh
hugo server
```
{{</* /tab */>}}
{{</* tab label="ビルド" */>}}
```sh
hugo
```
{{</* /tab */>}}
{{</* /tabs */>}}
````

**表示結果**

{{< tabs >}}
{{< tab label="プレビュー" >}}
```sh
hugo server
```
{{< /tab >}}
{{< tab label="ビルド" >}}
```sh
hugo
```
{{< /tab >}}
{{< /tabs >}}

**パラメーター**

| 項目 | 使い方 |
| --- | --- |
| `label` | タブの表示名です。`label` と `lang` を両方省略すると、`Tab 1`、`Tab 2` のように連番になります。 |
| `lang` | `label` がないときに言語名を大文字で表示します。例えば `lang="html"` なら `HTML` になります。 |

## Hugo 標準のショートコード

動画の埋め込みなど、Hugo 標準の機能は[公式ドキュメント](https://gohugo.io/shortcodes/)をご覧ください。
