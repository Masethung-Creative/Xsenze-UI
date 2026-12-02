# Thinking

Effects › Buttons and fields. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/thinking.html

What an assistant shows while it works on an answer: a turning mark and words that shimmer. Put it where the answer will appear.

```html
<p class="xz-thinking" role="status"><span class="xz-thinking__text">Checking the fee records for Class 6…</span></p>
```

| Class or attribute | Use |
| --- | --- |
| `xz-thinking` | On the line, with `role="status"` so the words are read once. |
| `xz-thinking__text` | The words, which shimmer. |

Say what is happening, not just "Loading". With less motion both stand still.
