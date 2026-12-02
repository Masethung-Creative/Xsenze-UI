# Icons

Foundations › Pictures and brand. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/icons.html

Icons are line icons on a 24px grid with a 1.75px stroke and square ends. They take the colour of the text around them. Select an icon to copy its markup, or search them by meaning on the [Icons](https://xsenze-ui.vercel.app/docs/icons.html) page.

## Sizes

```html
<i data-xz-icon="graduation-cap" data-size="xs"></i>
<i data-xz-icon="graduation-cap" data-size="sm"></i>
<i data-xz-icon="graduation-cap"></i>
<i data-xz-icon="graduation-cap" data-size="lg"></i>
<i data-xz-icon="graduation-cap" data-size="xl"></i>
```

| Size | Pixels | Use |
| --- | --- | --- |
| `data-size="xs"` | 12 | Inside badges |
| `data-size="sm"` | 16 | Inside small buttons, inputs and table cells |
| default | 20 | Buttons, navigation, alerts |
| `data-size="lg"` | 24 | Empty states, page headers |
| `data-size="xl"` | 32 | Feature tiles |

## Accessibility

An icon next to a text label is decoration and is hidden from screen readers. An icon that stands alone needs a name: put `aria-label` on its button.

```html
<button class="xz-btn" type="button"><i data-xz-icon="download"></i> Download report</button>
<button class="xz-btn xz-btn--icon" type="button" aria-label="Download report"><i data-xz-icon="download"></i></button>
```
