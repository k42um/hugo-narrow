---
title: "メニューの設定"
date: 2026-12-23T00:00:00+09:00
slug: "menu"
summary: "メニューにリンクを追加し、関連するページをグループにまとめます。"
series: ["Test"]
series_order: 3
---

## ハンバーガーメニューの設定

ドックの三本線（☰）を押すと、`config/_default/menus.yaml` の `main` に登録したリンクが表示されます。サイト内のページは `pageRef` で指定し、外部サイトや RSS フィードなどの URL を直接指定するときは `url` を使います。

**リンクをグループ化するには、親の `name` と子の `parent` に同じ名前を指定します。** グループ名は自由に決められます。次の例では「カテゴリー」と「タグ」を「その他」という見出しの下にまとめます。

```yaml
main:
  - name: 記事
    pageRef: /posts
    weight: 10
    params:
      icon: posts

  - name: GitHub
    url: https://github.com/k42um/hugo-narrow
    weight: 15
    params:
      icon: github

  - name: アーカイブ
    pageRef: /archives
    weight: 20
    params:
      icon: archive

  - name: その他
    weight: 30

  - name: カテゴリー
    parent: その他
    pageRef: /categories
    weight: 1
    params:
      icon: categories

  - name: タグ
    parent: その他
    pageRef: /tags
    weight: 2
    params:
      icon: tags
```

### 表示例

![ハンバーガーメニューを開いた状態。記事、GitHub、アーカイブの下に「その他」のカテゴリーとタグが並びます。](menu.ja.png)

グループを複数作る場合は、グループごとに別の名前を付けます。`parent` を指定しないリンクは、ハンバーガーメニューの「メニュー」欄と**画面上部のメニューバー**の両方に表示されます。グループの見出しとその中のリンクは、ハンバーガーメニューにだけ表示されます。

## パラメーター一覧

| 項目 | 使い方 |
| --- | --- |
| `name` | リンクやグループの表示名です。 |
| `pageRef` | サイト内のページを `/posts` のように指定します。表示中の言語に合わせてリンク先が決まります。 |
| `url` | 外部サイトや RSS フィードなど、リンク先を直接指定するときに `pageRef` の代わりに使います。 |
| `weight` | 同じグループ内での表示順です。`10`、`20` のように小さい番号から並びます。 |
| `parent` | グループに入れるときに、親の `name` を指定します。 |
| `params.icon` | リンクの横に表示する[アイコンの名前]({{< relref "/posts/homepage" >}}#よく使うアイコン)です。`params` の下に `icon` を書きます。 |

## 言語ごとにメニューを変える

英語が既定の言語なら、英語版は `config/_default/menus.yaml`、日本語版は `config/_default/menus.ja.yaml` に書きます。表示名を翻訳しても、記事一覧へのリンクはどちらも `pageRef: /posts` のままです。
