# Page cover

Effects › Page parts. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/page-cover.html

> See also: the [pixel preloader](https://xsenze-ui.vercel.app/docs/components/preloader.html) covers one slow page; this one joins pages together. See every loader in the [loaders family](https://xsenze-ui.vercel.app/docs/components/loading.html#loading--family).

When someone follows a link to another page of your site, a thin line runs along the bottom and a cover wipes up over the page. The next page opens covered and the cover lifts off it, so the two pages feel like one. With `data-xz-pagecover="count"`, the first page of a visit also opens covered, counting from 000 to 100 while it loads.

```html
<button class="xz-btn" type="button" data-xz-pagecover-play>Show the cover</button>
<button class="xz-btn" type="button" data-xz-pagecover-play="count">Show the count</button>
```

## Add it to a site

Put the attribute on `<body>` of every page, or only on the menu whose links should use it. Then add one line to `<head>`, so the next page never shows for a moment before the script runs.

```html
<head>
  <!-- Between pages -->
  <script>try { if (sessionStorage.getItem('xz-pagecover') === 'go') document.documentElement.classList.add('xz-pagecover-in'); } catch {}</script>
  <!-- Or, with data-xz-pagecover="count": also the first page of a visit -->
  <script>try { if (sessionStorage.getItem('xz-pagecover') !== 'seen') document.documentElement.classList.add('xz-pagecover-in'); } catch {}</script>
</head>
<body data-xz-pagecover>
  …
</body>
```

| Attribute or property | Use |
| --- | --- |
| `data-xz-pagecover` | Links inside this element use the cover. `"count"` also covers the first page of a visit with the count. |
| `data-xz-pagecover="off"` | On a link, or around some links: those open as usual. |
| `data-xz-pagecover-play` | On a button: shows the cover in and out without leaving the page. `"count"` shows the count. |
| `--xz-pagecover-bg` | Colour of the cover. Default `--xz-bg`, with the paper grain on top. |

Links that open another site, a new tab, a download or a place on the same page are left alone, and so are clicks with Ctrl, ⌘ or Shift. If the next page does not open within four seconds, the cover lifts again. With less motion nothing is covered. The cover is hidden from screen readers, which simply hear the new page.
