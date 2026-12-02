# Flip card

Effects › Pictures and cards. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/flip-card.html

A card with a back that turns over on hover or keyboard focus, for a fact and its answer, or a person and their bio.

```html
<div class="xz-flipcard" style="width: min(100%, 18rem)">
  <div class="xz-flipcard__inner">
    <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-2" style="min-height: 10rem; justify-content: center; text-align: center"><span class="xz-overline">Did you know?</span><strong class="xz-h4">How many fees are paid on time?</strong></div></div>
    <div class="xz-card xz-flipcard__back"><div class="xz-card__body xz-stack xz-gap-2" style="min-height: 10rem; justify-content: center; text-align: center"><strong class="xz-h2">91%</strong><span class="xz-small xz-text-muted">after a term of reminders, up from 64%</span></div></div>
  </div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-flipcard` | The holder. |
| `xz-flipcard__inner` | Holds the two sides, the front first. |
| `xz-flipcard__back` | The back. |
| `is-turned` | Keeps it turned, for a click or a button. |

If the back holds something to press, put a link or button on the front too, so the card can be reached by keyboard. With less motion it turns at once.
