---
title: "画像ギャラリー"
date: 2024-01-16T22:30:00+08:00
draft: false
description: "Markdown で写真を並べ、同じ8枚の写真で3種類のレイアウトを比較できます。"
tags: ["gallery"]
categories: ["gallery"]
series: ["Test"]
series_order: 5
cover: bundle.avif
gallery:
  enabled: true
  defaultLayout: justified
lightbox:
  enabled: true
---

## 画像の配置場所

この記事では、単独で表示する写真を記事と同じフォルダに、ギャラリーの写真を複数の記事で使える `assets/images/` に置いています。

| 用途 | ファイルの配置場所 | Markdown に書くパス |
| --- | --- | --- |
| 記事専用 | `content/posts/gallery/bundle.avif` | `bundle.avif` |
| サイト共通 | `assets/images/01.avif` | `/images/01.avif` |
| 加工せずに配信 | `static/images/logo.png` | `/images/logo.png` |

`index.md` と同じフォルダにある画像は、ファイル名だけで指定できます。共通画像は先頭に `/` を付け、`assets` や `static` を省いて書きます。

## 画像を1枚表示する

`[]` に画像の内容を伝える代替テキスト、`()` に画像のパスを書きます。パスの後に空白を入れ、`" "` で囲んだ文章が写真の下のキャプションになります。

**書き方**

```markdown
![朝もやの中に重なる山並み](bundle.avif "撮影：Daniel Leone")
```

**表示結果**

![朝もやの中に重なる山並み](bundle.avif "撮影：Daniel Leone")

## ギャラリーを作る

ギャラリーを有効にすると、画像を2枚以上続けて書くだけで1つのギャラリーになります。別々に表示するには、画像の間に文章や見出しを入れます。

下の表示例で {{< icon name="layout" >}} を押すと、同じ写真を `justified` → `masonry` → `grid` の順に切り替えて比較できます。

**書き方**

```markdown
![淡い光に包まれた岩峰](/images/01.avif "撮影：Tobias Rademacher")
![星空の下の山々](/images/02.avif "撮影：Massimiliano Morosinotto")
![雲の間からのぞく山頂](/images/03.avif "撮影：Sascha Bosshard")
![霧の森を抜ける一本道](/images/04.avif "撮影：Yusuf Evli")
![朝霧に包まれた針葉樹林](/images/05.avif "撮影：Jay Mantri")
![白い斑点のある赤いキノコ](/images/06.avif "撮影：Florian van Duyn")
![湖面に映る木々と朝もや](/images/07.avif "撮影：Juan Davila")
![金色の光が差す山あいの谷](/images/08.avif "撮影：David Marcu")
```

**表示結果**

![淡い光に包まれた岩峰](/images/01.avif "撮影：Tobias Rademacher")
![星空の下の山々](/images/02.avif "撮影：Massimiliano Morosinotto")
![雲の間からのぞく山頂](/images/03.avif "撮影：Sascha Bosshard")
![霧の森を抜ける一本道](/images/04.avif "撮影：Yusuf Evli")
![朝霧に包まれた針葉樹林](/images/05.avif "撮影：Jay Mantri")
![白い斑点のある赤いキノコ](/images/06.avif "撮影：Florian van Duyn")
![湖面に映る木々と朝もや](/images/07.avif "撮影：Juan Davila")
![金色の光が差す山あいの谷](/images/08.avif "撮影：David Marcu")

**レイアウトの違い**

| レイアウト | 写真の並び方 |
| --- | --- |
| `justified` | 行ごとに高さをそろえ、写真の横幅を調整します。 |
| `masonry` | 列の幅をそろえ、縦横比を保ちながら空いた列に写真を積みます。 |
| `grid` | すべての写真を同じ大きさの枠に並べます。 |

## ギャラリーの設定

サイト全体で有効にするには、`config/_default/params.yaml` に次のように書きます。

```yaml
gallery:
  enabled: true
  defaultLayout: justified
  gap: 10
  targetRowHeight: 200
  lastRowBehavior: center
  columns: 4
  columnWidth: 200
```

**パラメーター**

| 項目 | 初期値 | 使い方 |
| --- | --- | --- |
| `enabled` | `false` | `true` で連続した画像をギャラリーにします。 |
| `defaultLayout` | `justified` | 最初に表示するレイアウトを上の3種類から選びます。 |
| `gap` | `10` | 画像同士の間隔（px）です。 |
| `targetRowHeight` | `200` | `justified` の各行の高さの目安（px）です。 |
| `lastRowBehavior` | `center` | `justified` の最終行を左寄せ（`left`）、中央（`center`）、右寄せ（`right`）、幅いっぱい（`fill`）、非表示（`hide`）から選びます。 |
| `columns` | `4` | `masonry` と `grid` の列数です。`auto` にすると表示幅に合わせて変わります。 |
| `columnWidth` | `200` | `columns: auto` のときの列幅の目安（px）です。 |

### 記事ごとに変更する

特定の記事だけ3列のグリッドで開くには、その記事の[フロントマター]({{< relref "/posts/post-front-matter" >}})に次の設定を追加します。指定しない項目はサイトの設定を引き継ぎます。

```yaml
gallery:
  defaultLayout: grid
  columns: 3
```

## ライトボックス

上の写真をクリックすると、拡大して表示できます。サイト全体で使う場合は `config/_default/params.yaml` に、記事ごとに設定する場合はフロントマターに書きます。

```yaml
lightbox:
  enabled: true
```

拡大表示だけを無効にするには `lightbox: false` と書きます。ギャラリーのレイアウトは変わりません。

## 画像の最適化

記事のフォルダや `assets/` に置いた JPEG・PNG 画像には、Hugo が元の形式に加えて WebP 版を生成します。`config/_default/params.yaml` の初期値は次のとおりです。

```yaml
image:
  webp: true
  quality: 82
```

`quality` は WebP の画質を `1`〜`100` で指定します。`webp: false` で WebP の生成を停止できます。この記事の AVIF 画像、`static/` 内の画像、外部 URL の画像は WebP 変換の対象外です。

写真は [Unsplash](https://unsplash.com/) より。ギャラリーの作例は [LightGallery](https://www.lightgalleryjs.com/demos/thumbnails/) を参考にしています。
