# Odometer

Components › Cards and numbers. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/odometer.html

> See also: Text and numbers. For a row of figures, put odometers in the [facts](https://xsenze-ui.vercel.app/docs/blocks.html#facts) block.

A number that rolls into place like a meter when it comes into view: every digit is a wheel that spins past zero twice and stops, the last digit first, each a little after the one to its right. Signs and letters such as + or % rise into place. Screen readers hear the number itself, not the wheels.

```html
<dl style="display: flex; flex-wrap: wrap; gap: var(--xz-space-8); margin: 0">
  <div><dt class="xz-overline">Real projects delivered</dt><dd style="margin: 0; font-family: var(--xz-font-display); font-size: 3.5rem; font-weight: var(--xz-font-weight-bold); line-height: 1.1; color: var(--xz-accent-text)"><span data-xz-odometer>47+</span></dd></div>
  <div><dt class="xz-overline">Roles in one person</dt><dd style="margin: 0; font-family: var(--xz-font-display); font-size: 3.5rem; font-weight: var(--xz-font-weight-bold); line-height: 1.1; color: var(--xz-accent-text)"><span data-xz-odometer>3</span></dd></div>
  <div><dt class="xz-overline">Years in design</dt><dd style="margin: 0; font-family: var(--xz-font-display); font-size: 3.5rem; font-weight: var(--xz-font-weight-bold); line-height: 1.1; color: var(--xz-accent-text)"><span data-xz-odometer>7+</span></dd></div>
</dl>
<button class="xz-btn xz-btn--secondary xz-btn--sm" type="button" id="odometer-replay" style="align-self: start">Roll again</button>
```

| Attribute or method | Use |
| --- | --- |
| `data-xz-odometer` | On an element holding the number as text, such as `47+` or `1,20,000`. It rolls once when most of it is on screen. |
| `data-xz-odometer="manual"` | Waits for `el.xzOdometer.play()`. |
| `el.xzOdometer` | `play()` rolls from zero, `show()` jumps to the number, `reset()` goes back to zero. |

The wheels use tabular figures, so the number does not jump about. With less motion the number shows at once.
