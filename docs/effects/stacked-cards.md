# Stacked cards

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/stacked-cards.html

Cards that stick near the top one after another as the page scrolls, so they pile up like a stack of paper.

```html
<div data-xz-scroller style="width: 100%; height: 24rem; overflow-y: auto; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div class="xz-stackcards" style="padding: var(--xz-space-6) var(--xz-space-6) 16rem">
    <article class="xz-card"><div class="xz-card__body" style="min-height: 9rem"><p class="xz-overline">Step 1</p><strong class="xz-h4">Fill the form</strong><p class="xz-small xz-text-muted">Online, in ten minutes, or on paper at the office.</p></div></article>
    <article class="xz-card"><div class="xz-card__body" style="min-height: 9rem"><p class="xz-overline">Step 2</p><strong class="xz-h4">Visit the school</strong><p class="xz-small xz-text-muted">Any Saturday, 9 am to 1 pm. Bring your child along.</p></div></article>
    <article class="xz-card"><div class="xz-card__body" style="min-height: 9rem"><p class="xz-overline">Step 3</p><strong class="xz-h4">Meet the teacher</strong><p class="xz-small xz-text-muted">A short, friendly talk; there is no test.</p></div></article>
    <article class="xz-card"><div class="xz-card__body" style="min-height: 9rem"><p class="xz-overline">Step 4</p><strong class="xz-h4">Pay the fee</strong><p class="xz-small xz-text-muted">By UPI, card or in three instalments.</p></div></article>
  </div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-stackcards` | On the list. Each child, up to six, is a card. |
| `--xz-stack-top` | Where the first card sticks (1rem). |
| `--xz-stack-step` | How much lower each next card sticks (3.25rem). |

It needs no script and moves only as fast as the reader scrolls.
