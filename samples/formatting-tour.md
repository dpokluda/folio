# Markdown formatting tour

A quick tour of what Folio renders — open this file to see the preview, then toggle
**Source Code Mode** (`Ctrl/Cmd + /`) to see the Markdown behind it.

## Text & inline formatting

You get the usual Markdown: **bold**, *italic*, ~~strikethrough~~, `inline code`,
[links](https://github.com/dpokluda/Folio), and footnotes.[^1]

## Lists

- Bullet lists
  - with nesting
- and more items

1. Ordered lists
2. count
3. automatically

### Task lists

- [x] Render Markdown into `#write`
- [x] Themeable CodeMirror source editor under `#typora-source`
- [ ] Add your own Typora themes

## Tables

| Feature        | Preview | Source mode |
| -------------- | :-----: | :---------: |
| Themeable      |   ✅    |     ✅      |
| Syntax colours |   ✅    |     ✅      |
| Export to PDF  |   ✅    |     —       |

## Code

```js
// Fenced code is highlighted with highlight.js in the preview.
function greet(name) {
  return `Hello, ${name}! Welcome to Folio.`;
}

console.log(greet('world'));
```

```python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

## Math

Use `$...$` for inline math, such as the quadratic equation $ax^2 + bx + c = 0$, where $a \ne 0$.
For a display math block, put `$$` on its own line before and after the formula.
The quadratic formula gives the solutions:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

For example, $x^2 - 5x + 6 = 0$ has $a = 1$, $b = -5$, and $c = 6$:

$$
x = \frac{5 \pm \sqrt{25 - 24}}{2} = \frac{5 \pm 1}{2}
$$

The two solutions are $x = 2$ and $x = 3$.

## Blockquote

> "Simplicity is the ultimate sophistication."
>
> Themes control the page, the type, and the source editor — Folio just wires it together.

## Diagrams

A ` ```mermaid ` fence is drawn as a diagram instead of a code block.

```mermaid
graph LR
  A[Write Markdown] --> B{Preview?}
  B -- yes --> C[Rendered page]
  B -- no --> D[Source editor]
  C --> E[Export to PDF]
```

```mermaid
sequenceDiagram
  participant U as You
  participant F as Folio
  U->>F: Open a document
  F-->>U: Rendered preview
  U->>F: Ctrl/Cmd+/
  F-->>U: Source editor
```

## Emoji

Ship it :rocket:  ·  Looks good :sparkles:  ·  Coffee first :coffee:

---

Folio is **not affiliated with, endorsed by, or sponsored by the Typora team**.
"Typora" is a trademark of its respective owner and is referenced here solely to describe
theme compatibility.

[^1]: Footnotes work too — handy for references and asides.
