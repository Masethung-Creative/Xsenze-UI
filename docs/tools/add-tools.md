# Add the tools files

Tools › Start here. Page with live previews: https://xsenze-ui.vercel.app/docs/tools/add-tools.html

The tools pack is one stylesheet and one script. Load them after the kit's own files, on the pages that use them. Everything else on this page needs them.

## From the CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-tools.min.css">
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-tools.min.js" defer></script>
```

## With npm

```html
import 'xsenze-ui/css';
import 'xsenze-ui/tools.css';
import Xsenze from 'xsenze-ui';
import tools from 'xsenze-ui/tools';
Xsenze.use(tools);
```

## Integration steps

1. Add the two files above. The script finds its parts by their `data-xz-*` attributes and starts them on page load.
2. Copy a part's markup from this page and change the words, names and values. Keep the classes.
3. Markup added later, such as a panel loaded from your server, starts with `Xsenze.init(element)`.
4. Listen for the part's `xz:*` events, or call the methods on its element, such as `element.xzSplit.set(40)`. Each section below lists them.
5. Check the page with the keyboard alone, and with the script switched off: every part says what it does without it.

| File | Size, gzipped | Holds |
| --- | --- | --- |
| `xsenze-tools.min.css` | 9 KB | Every style on this page |
| `xsenze-tools.min.js` | 19 KB | Split view, menu bar, dual list, readouts and timer, paper, before and after, colour, maths and text tools. Most of it is the colour maths and the maths reader. |

The script adds `Xsenze.tools`: `Xsenze.tools.color` (read, convert and compare colours), `Xsenze.tools.math.toMathML(text)` and `Xsenze.tools.letters(text)`, which splits text into letters the way people read them.
