# Deck

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/deck.html

Cards in a pile: a click, Enter or the right arrow sends the top card to the back, and the left arrow brings the last one back. For quotes, tips or a short story.

```html
<div data-xz-deck aria-label="What parents say" style="width: min(100%, 22rem); margin-inline: auto">
  <figure class="xz-card" style="margin: 0"><div class="xz-card__body xz-stack xz-gap-2"><blockquote style="margin: 0">"I see dues and homework on one screen."</blockquote><figcaption class="xz-small xz-text-muted">Parent, Class 6</figcaption></div></figure>
  <figure class="xz-card" style="margin: 0"><div class="xz-card__body xz-stack xz-gap-2"><blockquote style="margin: 0">"Fee day has no queue any more."</blockquote><figcaption class="xz-small xz-text-muted">Principal, Pune</figcaption></div></figure>
  <figure class="xz-card" style="margin: 0"><div class="xz-card__body xz-stack xz-gap-2"><blockquote style="margin: 0">"Results went out in one evening."</blockquote><figcaption class="xz-small xz-text-muted">Registrar, Bhopal</figcaption></div></figure>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-deck` | On the pile, with an `aria-label`. Each child is a card. |
| `--xz-deck-turn` | How much each card below is turned (2deg). |
| `xz:deck` | Event with `{ index }` of the card now on top. |

Only the top card is read by screen readers, and the new top card is announced. With less motion the cards change at once.
