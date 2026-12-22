---
title: "トップページのカスタマイズ"
date: 2026-12-22
slug: "homepage"
summary: "プロフィールと SNS リンクを設定し、最近の記事や注目のプロジェクトを好きな順番で並べます。"
series: ["Test"]
series_order: 2
---

[トップページ]({{< relref "/" >}})のプロフィールは `author`、表示する項目と順番は `home` で設定します。どちらもサイトの `config/_default/params.yaml` に記述できます。

## プロフィールと SNS リンク

```yaml
author:
  name: "Hugo Narrow"
  title: "シンプルで読みやすい Hugo テーマ"
  description: "文章の読みやすさと使いやすさを大切にしています。"
  avatar: "/images/avatar.svg"
  social:
    - name: "GitHub"
      url: "https://github.com/k42um/hugo-narrow"
      icon: "github"
    - name: "X"
      url: "https://x.com/username"
      icon: "x"
    - name: "メール"
      url: "mailto:hello@example.com"
      icon: "email"
```

| 項目 | 表示内容 |
| --- | --- |
| `name` | プロフィールの名前です。省略するとサイト名を使います。 |
| `title` | 名前の下に表示する肩書きです。 |
| `description` | 肩書きの下に表示する自己紹介文です。 |
| `avatar` | 画像はサイトの `static/` ディレクトリに置いてください。`static/images/avatar.svg` なら `/images/avatar.svg` と指定します。省略すると名前の先頭の1文字を表示します。 |
| `social` | 自己紹介の下に並ぶリンクです。記述した順に表示します。 |

### リンクを追加する

`social` の各項目に、表示名を `name`、リンク先を `url`、アイコン名を `icon` で指定します。`assets/icons/github.svg` なら `github` と書きます。

個人サイトなど、文字だけのリンクを追加する場合は `icon` を省略してください。

```yaml
    - name: "ポートフォリオ"
      url: "https://example.com/"
```

### よく使うアイコン

| アイコン | 用途 | `icon` の値 |
| :---: | --- | --- |
| {{< icon name="github" >}} | GitHub | `github` |
| {{< icon name="x" >}} | X | `x` |
| {{< icon name="linkedin" >}} | LinkedIn | `linkedin` |
| {{< icon name="youtube" >}} | YouTube | `youtube` |
| {{< icon name="email" >}} | メール | `email` |
| {{< icon name="rss" >}} | RSS | `rss` |

[すべてのアイコンを見る](https://github.com/k42um/hugo-narrow/tree/main/assets/icons)

### 言語ごとにプロフィールを変える

トップページの Markdown ファイルの先頭に **`author` があればその設定を使い、なければ `params.yaml` の `author` を使います。**

例えば、英語を既定の言語にして、日本語版だけ肩書きを変えてみます。まず、`config/_default/params.yaml` に共通のプロフィールを書きます。

```yaml
author:
  name: "Haru"
  title: "Web designer"
  avatar: "/images/avatar.svg"
```

英語版の `content/_index.md` には `author` を書かないので、肩書きは「Web designer」になります。

日本語版の `content/_index.ja.md` では、ファイル先頭の `---` で囲んだ部分に `author` を書きます。

```markdown
---
title: "ホーム"
author:
  name: "Haru"
  title: "ウェブデザイナー"
  avatar: "/images/avatar.svg"
---
```

これで日本語版には「ウェブデザイナー」と表示されます。**`author` は項目ごとではなく、プロフィール全体で切り替わります。** 日本語版に `title` だけを書くと、共通の `name` や `avatar`、`social` は引き継がれません。共通の `author` を丸ごとコピーして、変えたい項目だけ編集してください。

## 表示する項目と順番

`config/_default/params.yaml` の `home.contentOrder` に、上から表示したい順に項目を並べます。次の例では、プロフィールの直後に自由に書いた文章を挟みます。

```yaml
home:
  recentPostsCount: 3
  contentOrder:
    - author-section
    - page-content
    - recent-posts
    - featured-projects
```

| 設定値 | 表示内容 |
| --- | --- |
| `author-section` | プロフィールと SNS リンク |
| `page-content` | トップページの Markdown 本文 |
| `recent-posts` | 最近の記事 |
| `featured-projects` | 注目のプロジェクト |

非表示にしたい項目はリストから削除します。`contentOrder` を省略するか空にすると、プロフィール、最近の記事、注目のプロジェクトの順に戻ります。

## 最近の記事

上の例の `recentPostsCount: 3` は、最近の記事を最大3件表示します。表示対象は `config/_default/hugo.yaml` の `mainSections` で指定します。

```yaml
mainSections: ["posts"]
```

`content/posts/` と `content/news/` の両方を対象にする場合は `mainSections: ["posts", "news"]` と書きます。「すべて表示」のリンク先は先頭の `posts` です。

## 注目のプロジェクト

`content/projects/` 内のプロジェクトのフロントマターに `featured: true` を指定すると、トップページに最大4件まで表示されます。

## トップページに文章を追加する

`content/_index.md` のフロントマターを閉じる `---` の下に Markdown で本文を書きます。日本語版なら `content/_index.ja.md` に書きます。

```markdown
## このサイトについて

週末に作ったものと、開発中に気づいたことを記録しています。
```

この見出しと文章は、`contentOrder` に `page-content` を入れた位置に表示されます。
