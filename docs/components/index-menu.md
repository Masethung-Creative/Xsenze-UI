# Index menu

Components › Navigation. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/index-menu.html

> See also: Part of the [navigation family](https://xsenze-ui.vercel.app/docs/components/navigation.html#navigation--family): every way to move around.

Big numbered rows for a site's main pages, the name at the start and its number at the end. The current page, and the row under the pointer, turn to reverse colours. Prompt links for elsewhere go underneath. Open it in `xz-drawer--index`, a drawer without a box that dims the page behind it, with a "Close" button in words.

```html
<div style="display: flex; justify-content: flex-end; width: 100%">
  <button class="xz-closeword" type="button" data-xz-open="#ix-menu">Menu<i data-xz-icon="menu" data-size="sm"></i></button>
<dialog class="xz-drawer xz-drawer--index" id="ix-menu" aria-label="Menu">
  <div class="xz-drawer__header">
    <button class="xz-closeword" type="button" data-xz-close>Close<i data-xz-icon="x" data-size="sm"></i></button>
  </div>
  <div class="xz-drawer__body">
    <ol class="xz-indexmenu">
      <li><a class="xz-indexmenu__link" href="#index-menu" aria-current="page">Home<span class="xz-indexmenu__num">01</span></a></li>
      <li><a class="xz-indexmenu__link" href="#index-menu">About<span class="xz-indexmenu__num">02</span></a></li>
      <li><a class="xz-indexmenu__link" href="#index-menu">Work<span class="xz-indexmenu__num">03</span></a></li>
      <li><a class="xz-indexmenu__link" href="#index-menu">Notes<span class="xz-indexmenu__num">04</span></a></li>
      <li><a class="xz-indexmenu__link" href="#index-menu">Contact<span class="xz-indexmenu__num">05</span></a></li>
    </ol>
    <ul class="xz-prompts" aria-label="Elsewhere">
      <li><a class="xz-link--prompt" href="#index-menu">Mail</a></li>
      <li><a class="xz-link--prompt" href="#index-menu">LinkedIn</a></li>
      <li><a class="xz-link--prompt" href="#index-menu">Instagram</a></li>
    </ul>
  </div>
</dialog>
</div>
```

## On the page

The same list works without the drawer, for a site map or a footer.

```html
<nav aria-label="Pages" style="width: min(100%, 20rem); margin-inline: auto">
  <ol class="xz-indexmenu">
    <li><a class="xz-indexmenu__link" href="#index-menu--inline">Home<span class="xz-indexmenu__num">01</span></a></li>
    <li><a class="xz-indexmenu__link" href="#index-menu--inline" aria-current="page">About<span class="xz-indexmenu__num">02</span></a></li>
    <li><a class="xz-indexmenu__link" href="#index-menu--inline">Work<span class="xz-indexmenu__num">03</span></a></li>
    <li><a class="xz-indexmenu__link" href="#index-menu--inline">Contact<span class="xz-indexmenu__num">04</span></a></li>
  </ol>
</nav>
```

| Class | Use |
| --- | --- |
| `ol.xz-indexmenu` | The list of pages. |
| `xz-indexmenu__link`, `xz-indexmenu__num` | Each row and its number. `aria-current="page"` marks the page you are on. |
| `xz-drawer--index` | On a `dialog.xz-drawer`: no box, the page dimmed, the menu at the top end corner. Opens with `data-xz-open`, closes with Escape or `data-xz-close`. |
| `xz-closeword` | A button in words, such as "Menu" or "Close", with an icon after it. |
