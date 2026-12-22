---
title: "Markdown Syntax Guide"
date: 2024-01-15T10:00:00+08:00
draft: false
summary: "Compare Markdown syntax with the way Hugo Narrow renders each example."
aliases: ["/posts/markdown-syntax-guide/"]
tags: ["markdown"]
---

Copy each Markdown example into a `.md` file. Tabs use Hugo shortcodes, formulas use KaTeX, and diagrams use Mermaid. Footnote text appears at the end of the page.

## Headings

**Markdown**

```markdown
# Heading 1

This is a paragraph under a level 1 heading.

## Heading 2

This is a paragraph under a level 2 heading.

### Heading 3

This is a paragraph under a level 3 heading.

#### Heading 4

This is a paragraph under a level 4 heading.

##### Heading 5

This is a paragraph under a level 5 heading.

###### Heading 6

This is a paragraph under a level 6 heading.
```

**Result**

# Heading 1

This is a paragraph under a level 1 heading.

## Heading 2

This is a paragraph under a level 2 heading.

### Heading 3

This is a paragraph under a level 3 heading.

#### Heading 4

This is a paragraph under a level 4 heading.

##### Heading 5

This is a paragraph under a level 5 heading.

###### Heading 6

This is a paragraph under a level 6 heading.

## Paragraphs and Text Formatting

**Markdown**

```markdown
This is a normal paragraph. It can contain **bold text**, *italic text*, ***bold italic text***, ~~strikethrough~~, `inline code`, and [link text](https://example.com).

This is another paragraph to test spacing between paragraphs.
```

**Result**

This is a normal paragraph. It can contain **bold text**, *italic text*, ***bold italic text***, ~~strikethrough~~, `inline code`, and [link text](https://example.com).

This is another paragraph to test spacing between paragraphs.

## Blockquotes

**Markdown**

```markdown
> This is a simple blockquote.
>
> Blockquotes can contain multiple paragraphs.

> This is an example of a nested blockquote:
>
> > This is nested quote content.
> >
> > Multiple levels of nesting are possible.
```

**Result**

> This is a simple blockquote.
>
> Blockquotes can contain multiple paragraphs.

> This is an example of a nested blockquote:
>
> > This is nested quote content.
> >
> > Multiple levels of nesting are possible.

## Lists

### Unordered List

**Markdown**

```markdown
- First item
- Second item
  - Nested item 1
  - Nested item 2
    - Even deeper nested item
- Third item
```

**Result**

- First item
- Second item
  - Nested item 1
  - Nested item 2
    - Even deeper nested item
- Third item

### Ordered List

**Markdown**

```markdown
1. First item
2. Second item
   1. Nested ordered item 1
   2. Nested ordered item 2
      1. Even deeper nested item
3. Third item
```

**Result**

1. First item
2. Second item
   1. Nested ordered item 1
   2. Nested ordered item 2
      1. Even deeper nested item
3. Third item

### Task List (Checkbox)

**Markdown**

```markdown
- [x] Completed task
- [ ] Incomplete task
- [x] Another completed task
- [ ] Nested task list
  - [x] Subtask 1 (done)
  - [ ] Subtask 2 (not done)
  - [x] Subtask 3 (done)
```

**Result**

- [x] Completed task
- [ ] Incomplete task
- [x] Another completed task
- [ ] Nested task list
  - [x] Subtask 1 (done)
  - [ ] Subtask 2 (not done)
  - [x] Subtask 3 (done)

### Definition List

**Markdown**

```markdown
Term 1
: This is the definition for term 1.

Term 2
: This is the definition for term 2.
: Terms can have multiple definitions.
```

**Result**

Term 1
: This is the definition for term 1.

Term 2
: This is the definition for term 2.
: Terms can have multiple definitions.

## Code

### Inline Code

**Markdown**

```markdown
This is a paragraph with `console.log('Hello World')` inside.
```

**Result**

This is a paragraph with `console.log('Hello World')` inside.

### Code Blocks

**Markdown**

````markdown
```javascript {lineNos=true hl_lines=[3,6,8] filename=main.js}
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}


const result = fibonacci(10);
console.log(`The 10th Fibonacci number is: ${result}`);

// Async/Await
const asyncFunction = async () => {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
```
````

**Result**

```javascript {lineNos=true hl_lines=[3,6,8] filename=main.js}
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}


const result = fibonacci(10);
console.log(`The 10th Fibonacci number is: ${result}`);

// Async/Await
const asyncFunction = async () => {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
```

## Tabs

Use the `tabs` and `tab` shortcodes to switch between arbitrary Markdown content.

**Markdown**

````markdown
{{</* tabs */>}}
{{</* tab label="Overview" */>}}
This panel can contain normal paragraphs, inline code like `npm run dev`, and emphasis.

- Shared notes
- Setup checklist
- Any Markdown block
{{</* /tab */>}}
{{</* tab label="Code" */>}}
```javascript {filename=fetch-user.js}
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error("User not found");
  return response.json();
}
```
{{</* /tab */>}}
{{</* tab label="Result" */>}}
> The tab shortcode is content-agnostic.
>
> You can mix prose, code blocks, lists, quotes, or images in each panel.
{{</* /tab */>}}
{{</* /tabs */>}}
````

**Result**

{{< tabs >}}
{{< tab label="Overview" >}}
This panel can contain normal paragraphs, inline code like `npm run dev`, and emphasis.

- Shared notes
- Setup checklist
- Any Markdown block
{{< /tab >}}
{{< tab label="Code" >}}
```javascript {filename=fetch-user.js}
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error("User not found");
  return response.json();
}
```
{{< /tab >}}
{{< tab label="Result" >}}
> The tab shortcode is content-agnostic.
>
> You can mix prose, code blocks, lists, quotes, or images in each panel.
{{< /tab >}}
{{< /tabs >}}

## Tables

**Markdown**

```markdown
| Left Align | Center Align | Right Align |
|:-----------|:------------:|------------:|
| Content 1  | Content 2    | Content 3   |
| Longer content | Medium    | Short       |
| Data A     | Data B       | Data C      |
```

**Result**

| Left Align | Center Align | Right Align |
|:-----------|:------------:|------------:|
| Content 1  | Content 2    | Content 3   |
| Longer content | Medium    | Short       |
| Data A     | Data B       | Data C      |

## Horizontal Rule

**Markdown**

```markdown
---
```

**Result**

---

## Images

**Markdown**

```markdown
![Sample Image](/images/01.avif "Sample Image")
```

**Result**

![Sample Image](/images/01.avif "Sample Image")

## Links

**Markdown**

```markdown
This is a [regular link](https://example.com).

This is a [link with title](https://example.com "Link Title").

This is a reference-style link: [Reference Link][1]

[1]: https://example.com "Reference Link Title"
```

**Result**

This is a [regular link](https://example.com).

This is a [link with title](https://example.com "Link Title").

This is a reference-style link: [Reference Link][1]

[1]: https://example.com "Reference Link Title"

## Footnotes

**Markdown**

```markdown
This is a paragraph with a footnote[^1].

Here is another footnote[^note].

[^1]: This is the content of the first footnote.

[^note]: This is the content of a named footnote.
```

**Result**

This is a paragraph with a footnote[^1].

Here is another footnote[^note].

[^1]: This is the content of the first footnote.

[^note]: This is the content of a named footnote.

## Highlighted Text

**Markdown**

```markdown
This is a paragraph with ==highlighted text==.
```

**Result**

This is a paragraph with ==highlighted text==.

## Superscript and Subscript

**Markdown**

```markdown
H~2~O is the chemical formula for water.

E = mc^2^ is Einstein's mass-energy equation.
```

**Result**

H~2~O is the chemical formula for water.

E = mc^2^ is Einstein's mass-energy equation.

## Keyboard Keys

**Markdown**

```markdown
Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy text.
```

**Result**

Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy text.

## Math

### Inline Formula

**Markdown**

```markdown
Inline formula: $E = mc^2$
```

**Result**

Inline formula: $E = mc^2$

### Block Formula

**Markdown**

```markdown
$$x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$$

$$e^{i\pi} + 1 = 0$$

$$\begin{pmatrix} a & b \\\\ c & d \end{pmatrix} \begin{pmatrix} x \\\\ y \end{pmatrix} = \begin{pmatrix} ax + by \\\\ cx + dy \end{pmatrix}$$
```

**Result**

$$x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$$

$$e^{i\pi} + 1 = 0$$

$$\begin{pmatrix} a & b \\\\ c & d \end{pmatrix} \begin{pmatrix} x \\\\ y \end{pmatrix} = \begin{pmatrix} ax + by \\\\ cx + dy \end{pmatrix}$$

## Mermaid

**Markdown**

````markdown
```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    participant Database

    User->>Browser: Enter URL
    Browser->>Server: Send HTTP Request
    Server->>Database: Query Data
    Database-->>Server: Return Data
    Server-->>Browser: Return HTML
    Browser-->>User: Display Page
```
````

**Result**

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    participant Database

    User->>Browser: Enter URL
    Browser->>Server: Send HTTP Request
    Server->>Database: Query Data
    Database-->>Server: Return Data
    Server-->>Browser: Return HTML
    Browser-->>User: Display Page
```

## Alert

Start with `> [!TYPE]` and prefix each line of the message with `>`. Append `+` to start expanded or `-` to start collapsed. Add a custom title after the sign.

**Markdown**

```markdown
> [!NOTE]
> This is a note.

> [!TIP]
> This is a tip.

> [!IMPORTANT]
> This is important information.

> [!WARNING]
> This is a warning.

> [!CAUTION]
> This is a caution.

> [!NOTE]+ Custom Title (Click to Collapse)
> This is an expanded foldable alert box by default. Click the title to collapse the content.
```

**Result**

> [!NOTE]
> This is a note.

> [!TIP]
> This is a tip.

> [!IMPORTANT]
> This is important information.

> [!WARNING]
> This is a warning.

> [!CAUTION]
> This is a caution.

> [!NOTE]+ Custom Title (Click to Collapse)
> This is an expanded foldable alert box by default. Click the title to collapse the content.

## Details

**Markdown**

```markdown
<details>
<summary>Click to expand details</summary>

This is the collapsed detailed content.

You can include any Markdown syntax here:

- List item
- **Bold text**
- `Code`

</details>
```

**Result**

<details>
<summary>Click to expand details</summary>

This is the collapsed detailed content.

You can include any Markdown syntax here:

- List item
- **Bold text**
- `Code`

</details>
