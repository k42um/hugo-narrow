---
title: "Markdown の書き方"
date: 2024-01-15T10:00:00+08:00
draft: false
summary: "Markdown の記法と Hugo Narrow での表示結果を項目ごとに比較できます。"
aliases: ["/posts/markdown-の書き方/"]
tags: ["markdown"]
---

各項目の「書き方」をコピーして、記事の `.md` ファイルに貼り付けてください。タブは Hugo のショートコード、数式は KaTeX、図は Mermaid を使います。脚注の本文はページ末尾に表示されます。

## 見出し

**書き方**

```markdown
# 見出し 1

レベル 1 の見出しに続く段落です。

## 見出し 2

レベル 2 の見出しに続く段落です。

### 見出し 3

レベル 3 の見出しに続く段落です。

#### 見出し 4

レベル 4 の見出しに続く段落です。

##### 見出し 5

レベル 5 の見出しに続く段落です。

###### 見出し 6

レベル 6 の見出しに続く段落です。
```

**表示結果**

# 見出し 1

レベル 1 の見出しに続く段落です。

## 見出し 2

レベル 2 の見出しに続く段落です。

### 見出し 3

レベル 3 の見出しに続く段落です。

#### 見出し 4

レベル 4 の見出しに続く段落です。

##### 見出し 5

レベル 5 の見出しに続く段落です。

###### 見出し 6

レベル 6 の見出しに続く段落です。

## 段落と文字の装飾

**書き方**

```markdown
通常の段落です。**太字**、*斜体*、***太字の斜体***、~~取り消し線~~、`インラインコード`、[リンク](https://example.com)を含められます。

段落と段落の間隔を確認するための、もう一つの段落です。
```

**表示結果**

通常の段落です。**太字**、*斜体*、***太字の斜体***、~~取り消し線~~、`インラインコード`、[リンク](https://example.com)を含められます。

段落と段落の間隔を確認するための、もう一つの段落です。

## 引用

**書き方**

```markdown
> これはシンプルな引用です。
>
> 引用には複数の段落を含められます。

> 引用の中に別の引用を入れる例です。
>
> > ここが内側の引用です。
> >
> > さらに深い階層にも引用を入れられます。
```

**表示結果**

> これはシンプルな引用です。
>
> 引用には複数の段落を含められます。

> 引用の中に別の引用を入れる例です。
>
> > ここが内側の引用です。
> >
> > さらに深い階層にも引用を入れられます。

## リスト

### 箇条書き

**書き方**

```markdown
- 1番目の項目
- 2番目の項目
  - 子項目 1
  - 子項目 2
    - さらに深い階層の項目
- 3番目の項目
```

**表示結果**

- 1番目の項目
- 2番目の項目
  - 子項目 1
  - 子項目 2
    - さらに深い階層の項目
- 3番目の項目

### 番号付きリスト

**書き方**

```markdown
1. 1番目の項目
2. 2番目の項目
   1. 番号付きの子項目 1
   2. 番号付きの子項目 2
      1. さらに深い階層の項目
3. 3番目の項目
```

**表示結果**

1. 1番目の項目
2. 2番目の項目
   1. 番号付きの子項目 1
   2. 番号付きの子項目 2
      1. さらに深い階層の項目
3. 3番目の項目

### タスクリスト（チェックボックス）

**書き方**

```markdown
- [x] 完了したタスク
- [ ] 未完了のタスク
- [x] 完了した別のタスク
- [ ] 子タスクを含むリスト
  - [x] 子タスク 1（完了）
  - [ ] 子タスク 2（未完了）
  - [x] 子タスク 3（完了）
```

**表示結果**

- [x] 完了したタスク
- [ ] 未完了のタスク
- [x] 完了した別のタスク
- [ ] 子タスクを含むリスト
  - [x] 子タスク 1（完了）
  - [ ] 子タスク 2（未完了）
  - [x] 子タスク 3（完了）

### 定義リスト

**書き方**

```markdown
用語 1
: 用語 1 の定義です。

用語 2
: 用語 2 の定義です。
: 一つの用語に複数の定義を付けられます。
```

**表示結果**

用語 1
: 用語 1 の定義です。

用語 2
: 用語 2 の定義です。
: 一つの用語に複数の定義を付けられます。

## コード

### インラインコード

**書き方**

```markdown
段落の中に `console.log('Hello World')` を記述した例です。
```

**表示結果**

段落の中に `console.log('Hello World')` を記述した例です。

### コードブロック

**書き方**

````markdown
```javascript {lineNos=true hl_lines=[3,6,8] filename=main.js}
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}


const result = fibonacci(10);
console.log(`フィボナッチ数列の第10項は ${result}`);

// Async/Await
const asyncFunction = async () => {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('データの取得に失敗しました', error);
  }
};
```
````

**表示結果**

```javascript {lineNos=true hl_lines=[3,6,8] filename=main.js}
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}


const result = fibonacci(10);
console.log(`フィボナッチ数列の第10項は ${result}`);

// Async/Await
const asyncFunction = async () => {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('データの取得に失敗しました', error);
  }
};
```

## タブ

`tabs` と `tab` ショートコードを使うと、Markdown で書いた内容をタブで切り替えられます。

**書き方**

````markdown
{{</* tabs */>}}
{{</* tab label="概要" */>}}
各タブには通常の段落、`npm run dev` のようなインラインコード、強調した文字を入れられます。

- 共有メモ
- セットアップのチェックリスト
- 任意の Markdown ブロック
{{</* /tab */>}}
{{</* tab label="コード" */>}}
```javascript {filename=fetch-user.js}
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error("ユーザーが見つかりません");
  return response.json();
}
```
{{</* /tab */>}}
{{</* tab label="結果" */>}}
> タブにはさまざまな内容を入れられます。
>
> 各タブで文章、コードブロック、リスト、引用、画像を組み合わせられます。
{{</* /tab */>}}
{{</* /tabs */>}}
````

**表示結果**

{{< tabs >}}
{{< tab label="概要" >}}
各タブには通常の段落、`npm run dev` のようなインラインコード、強調した文字を入れられます。

- 共有メモ
- セットアップのチェックリスト
- 任意の Markdown ブロック
{{< /tab >}}
{{< tab label="コード" >}}
```javascript {filename=fetch-user.js}
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error("ユーザーが見つかりません");
  return response.json();
}
```
{{< /tab >}}
{{< tab label="結果" >}}
> タブにはさまざまな内容を入れられます。
>
> 各タブで文章、コードブロック、リスト、引用、画像を組み合わせられます。
{{< /tab >}}
{{< /tabs >}}

## 表

**書き方**

```markdown
| 左寄せ | 中央揃え | 右寄せ |
|:-------|:--------:|-------:|
| 内容 1 | 内容 2 | 内容 3 |
| 長めのテキスト | 中くらい | 短文 |
| データ A | データ B | データ C |
```

**表示結果**

| 左寄せ | 中央揃え | 右寄せ |
|:-------|:--------:|-------:|
| 内容 1 | 内容 2 | 内容 3 |
| 長めのテキスト | 中くらい | 短文 |
| データ A | データ B | データ C |

## 水平線

**書き方**

```markdown
---
```

**表示結果**

---

## 画像

**書き方**

```markdown
![サンプル画像](/images/01.avif "サンプル画像")
```

**表示結果**

![サンプル画像](/images/01.avif "サンプル画像")

## リンク

**書き方**

```markdown
これは[通常のリンク](https://example.com)です。

これは[タイトル付きのリンク](https://example.com "リンクのタイトル")です。

これは[参照形式のリンク][1]です。

[1]: https://example.com "参照先のタイトル"
```

**表示結果**

これは[通常のリンク](https://example.com)です。

これは[タイトル付きのリンク](https://example.com "リンクのタイトル")です。

これは[参照形式のリンク][1]です。

[1]: https://example.com "参照先のタイトル"

## 脚注

**書き方**

```markdown
脚注の付いた段落です[^1]。

もう一つ、名前付きの脚注を付けます[^note]。

[^1]: 最初の脚注の内容です。

[^note]: 名前付きの脚注の内容です。
```

**表示結果**

脚注の付いた段落です[^1]。

もう一つ、名前付きの脚注を付けます[^note]。

[^1]: 最初の脚注の内容です。

[^note]: 名前付きの脚注の内容です。

## ハイライト

**書き方**

```markdown
段落の中の ==この部分を強調== します。
```

**表示結果**

段落の中の ==この部分を強調== します。

## 上付き文字と下付き文字

**書き方**

```markdown
水の化学式は H~2~O です。

E = mc^2^ はアインシュタインの質量とエネルギーの関係式です。
```

**表示結果**

水の化学式は H~2~O です。

E = mc^2^ はアインシュタインの質量とエネルギーの関係式です。

## キーボードのキー

**書き方**

```markdown
テキストをコピーするには <kbd>Ctrl</kbd> + <kbd>C</kbd> を押します。
```

**表示結果**

テキストをコピーするには <kbd>Ctrl</kbd> + <kbd>C</kbd> を押します。

## 数式

### 行内数式

**書き方**

```markdown
行内数式の例は $E = mc^2$ です。
```

**表示結果**

行内数式の例は $E = mc^2$ です。

### ブロック数式

**書き方**

```markdown
$$x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$$

$$e^{i\pi} + 1 = 0$$

$$\begin{pmatrix} a & b \\\\ c & d \end{pmatrix} \begin{pmatrix} x \\\\ y \end{pmatrix} = \begin{pmatrix} ax + by \\\\ cx + dy \end{pmatrix}$$
```

**表示結果**

$$x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$$

$$e^{i\pi} + 1 = 0$$

$$\begin{pmatrix} a & b \\\\ c & d \end{pmatrix} \begin{pmatrix} x \\\\ y \end{pmatrix} = \begin{pmatrix} ax + by \\\\ cx + dy \end{pmatrix}$$

## Mermaid

**書き方**

````markdown
```mermaid
sequenceDiagram
    participant User as ユーザー
    participant Browser as ブラウザ
    participant Server as サーバー
    participant Database as データベース

    User->>Browser: URL を入力
    Browser->>Server: HTTP リクエストを送信
    Server->>Database: データを問い合わせ
    Database-->>Server: データを返す
    Server-->>Browser: HTML を返す
    Browser-->>User: ページを表示
```
````

**表示結果**

```mermaid
sequenceDiagram
    participant User as ユーザー
    participant Browser as ブラウザ
    participant Server as サーバー
    participant Database as データベース

    User->>Browser: URL を入力
    Browser->>Server: HTTP リクエストを送信
    Server->>Database: データを問い合わせ
    Database-->>Server: データを返す
    Server-->>Browser: HTML を返す
    Browser-->>User: ページを表示
```

## 注意書き

`> [!種類]` の次の行に `>` を付けて本文を書きます。種類の後に `+` を付けると最初は開き、`-` を付けると閉じます。その後ろに独自のタイトルを指定できます。

**書き方**

```markdown
> [!NOTE]
> 補足情報です。

> [!TIP]
> 役立つヒントです。

> [!IMPORTANT]
> 重要なお知らせです。

> [!WARNING]
> 警告です。

> [!CAUTION]
> 注意が必要です。

> [!NOTE]+ 独自のタイトル（クリックで折りたたむ）
> 最初は開いた状態です。タイトルをクリックすると内容を折りたためます。
```

**表示結果**

> [!NOTE]
> 補足情報です。

> [!TIP]
> 役立つヒントです。

> [!IMPORTANT]
> 重要なお知らせです。

> [!WARNING]
> 警告です。

> [!CAUTION]
> 注意が必要です。

> [!NOTE]+ 独自のタイトル（クリックで折りたたむ）
> 最初は開いた状態です。タイトルをクリックすると内容を折りたためます。

## 折りたたみ

**書き方**

```markdown
<details>
<summary>クリックして詳細を表示</summary>

ここが最初は折りたたまれている部分です。

中には Markdown の各種記法を使えます。

- リストの項目
- **太字**
- `コード`

</details>
```

**表示結果**

<details>
<summary>クリックして詳細を表示</summary>

ここが最初は折りたたまれている部分です。

中には Markdown の各種記法を使えます。

- リストの項目
- **太字**
- `コード`

</details>
