# Motion

Foundations › Shape and motion. Page with live previews: https://xsenze-ui.vercel.app/docs/foundations/motion.html

Motion shows where something came from and that an action worked. Keep it short. Everything stops when a person has asked their device to reduce motion.

| Token | Value | Use |
| --- | --- | --- |
| `--xz-duration-fast` | 120ms | Hover, press and focus changes |
| `--xz-duration-base` | 200ms | Menus, tooltips, toggles |
| `--xz-duration-slow` | 320ms | Modals, toasts, progress bars |
| `--xz-duration-slower` | 480ms | Drawers and full-page changes |
| `--xz-duration-reveal` | 640ms | Text and sections rising into place as the page loads or scrolls |
| `--xz-ease-out` | Fast start, soft stop | Things entering the screen. The default. |
| `--xz-ease-in` | Soft start, fast end | Things leaving the screen |
| `--xz-ease-in-out` | Soft at both ends | Things that move from one place to another |

## Entrance classes

Add one of these classes when you show an element. Select a box to play it again.

```html
<button type="button" class="doc-box xz-fade-in" data-motion="xz-fade-in">fade-in</button>
<button type="button" class="doc-box xz-slide-up" data-motion="xz-slide-up">slide-up</button>
<button type="button" class="doc-box xz-scale-in" data-motion="xz-scale-in">scale-in</button>
```
