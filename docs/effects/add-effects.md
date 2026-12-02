# Add the effects file

Effects › Start here. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/add-effects.html

The pack is one stylesheet and one script. Load them after the kit's own files, on the pages that use them. The stylesheet alone covers the still parts: the old-TV screen, lists, links, the menu, notes, marks and small print. The dot-matrix picture, bead trail, voxel pictures, ink brush, film frame, tape, odometer, goo reveal, project strip, roll-away pictures, photo and dots, voice note, sway, text scramble, hanging pass, dot trail, page cover, status strip, glitch band, water reflection, preloader, showcase and 2.5D scene also need the script.

## From the CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.13.0/dist/xsenze.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.13.0/dist/xsenze-fx.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.13.0/dist/xsenze.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.13.0/dist/xsenze-fx.min.js" defer></script>
```

## With npm

```html
import 'xsenze-ui/css';
import 'xsenze-ui/fx.css';
import Xsenze from 'xsenze-ui';
import fx from 'xsenze-ui/fx';
Xsenze.use(fx);
```

## Integration steps

1. Add the files above. The script finds its parts by their `data-xz-*` attributes and starts them on page load; markup added later starts with `Xsenze.init(element)`. The menu opens with the kit's own drawer.
2. Copy a part's markup from this page and change the words, pictures and links. Keep the classes.
3. Use your own pictures, or free ones you may share. The photos on this page are in the public domain.
4. The dot-matrix picture reads the photo's pixels, so the photo must come from your own site, or from a server that allows it (CORS, with `crossorigin` on the image). Otherwise the plain photo shows.
5. Check the page with less motion switched on: grain, flicker, glitches, ripples and the live dot stand still, and nothing is lost.

| File | Size, gzipped | Holds |
| --- | --- | --- |
| `xsenze-fx.min.css` | 4 KB | Every style on this page |
| `xsenze-fx.min.js` | 7 KB | Dot-matrix picture, bead trail, voxel relief and portrait, ink brush, film and tape, sway, text scramble, odometer, goo reveal, project strip, roll-away pictures, photo and dots, voice note, hanging pass, dot trail, page cover, status strip, glitch band, water reflection, pixel preloader, showcase and 2.5D scene |

## Design tokens

The pack adds no colours or fonts of its own. Words, lines and marks use `--xz-text`, `--xz-text-muted` and `--xz-text-subtle`; labels, numbers and links use `--xz-font-mono`; the live dot uses the state colours. Words laid over a photo are always white, in both themes, because the photo stays dark.

| Custom property | Part | Default |
| --- | --- | --- |
| `--xz-crt-lines` | Strength of the scan lines, 0 to 1 | 0.16 |
| `--xz-crt-gap` | Distance between scan lines | 3px |
| `--xz-crt-grain` | Strength of the grain, 0 to 1 | 0.1 |
| `--xz-crt-vignette` | Darkness of the corners, 0 to 1 | 0.55 |
| `--xz-dotimage-bg` | Background behind the dots | #050505; none with `data-xz-mono` |
| `--xz-preloader-pixel` | Size of one square of the preloader picture, on `xz-preloader__art` | 10px |
| `--xz-corners-size`, `--xz-corners-color` | Size and colour of the corner marks | 0.875rem, `--xz-text-subtle` |
