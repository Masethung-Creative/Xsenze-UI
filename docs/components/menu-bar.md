# Menu bar

Components › Menus. Needs xsenze-tools.min.css and xsenze-tools.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/menu-bar.html

File, Edit and View menus for editor screens, such as a question paper or a certificate. Menus hold actions, tick items that switch something on and off, dot items that pick one of a group, and submenus. Ticks and dots change without closing the menu. Left and Right move along the bar, Down opens a menu, Escape closes it, and a letter jumps to the item that starts with it.

> See also: Part of the [menus family](https://xsenze-ui.vercel.app/docs/components/menu.html#menu--family): every menu side by side.

```html
<div style="max-width: 40rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface); overflow: hidden">
  <ul class="xz-menubar" data-xz-menubar aria-label="Question paper" id="mb-demo">
    <li>
      <button class="xz-menubar__trigger" type="button">File</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+alt+n">New paper</button></li>
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+o">Open…</button></li>
        <li>
          <button class="xz-menu__item" type="button">Open recent</button>
          <ul class="xz-menu__list">
            <li><button class="xz-menu__item" type="button">Unit test 3: Algebra</button></li>
            <li><button class="xz-menu__item" type="button">Mock test: Physics</button></li>
            <li><button class="xz-menu__item" type="button">Weekly quiz 12</button></li>
          </ul>
        </li>
        <li class="xz-menu__separator"></li>
        <li>
          <button class="xz-menu__item" type="button">Export as</button>
          <ul class="xz-menu__list">
            <li><button class="xz-menu__item" type="button">PDF</button></li>
            <li><button class="xz-menu__item" type="button">Word document</button></li>
            <li><button class="xz-menu__item" type="button">Answer key only</button></li>
          </ul>
        </li>
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+p">Print</button></li>
        <li class="xz-menu__separator"></li>
        <li><button class="xz-menu__item xz-menu__item--danger" type="button">Delete paper</button></li>
      </ul>
    </li>
    <li>
      <button class="xz-menubar__trigger" type="button">Edit</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+z">Undo</button></li>
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+shift+z">Redo</button></li>
        <li class="xz-menu__separator"></li>
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+d">Duplicate question</button></li>
        <li><button class="xz-menu__item" type="button" disabled>Paste as plain text</button></li>
      </ul>
    </li>
    <li>
      <button class="xz-menubar__trigger" type="button">View</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" role="menuitemcheckbox" aria-checked="true">Show answers</button></li>
        <li><button class="xz-menu__item" type="button" role="menuitemcheckbox">Show marks</button></li>
        <li class="xz-menu__separator"></li>
        <li>
          <ul class="xz-menu__group" aria-label="Zoom">
            <li><button class="xz-menu__item" type="button" role="menuitemradio">75%</button></li>
            <li><button class="xz-menu__item" type="button" role="menuitemradio" aria-checked="true">100%</button></li>
            <li><button class="xz-menu__item" type="button" role="menuitemradio">125%</button></li>
          </ul>
        </li>
      </ul>
    </li>
    <li>
      <button class="xz-menubar__trigger" type="button">Help</button>
      <ul class="xz-menu__list">
        <li><button class="xz-menu__item" type="button" data-xz-shortcut="mod+/">Keyboard shortcuts</button></li>
        <li><a class="xz-menu__item" href="#menu-bar">Writing good questions</a></li>
      </ul>
    </li>
  </ul>
  <div class="xz-panel__row" style="border-top: 0"><span class="xz-text-muted">Chosen</span><output class="xz-panel__value" id="mb-chosen">Nothing yet</output></div>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-menubar` + `data-xz-menubar` | On a `ul` with an `aria-label`. Each `li` holds an `xz-menubar__trigger` button and its `xz-menu__list`. |
| `xz-menu__item` | A button, or a link for a page. `disabled` greys it out; `xz-menu__item--danger` marks a risky action. |
| A nested `xz-menu__list` | After an item, makes it open a submenu. Right opens it and Left closes it (the other way round in right-to-left pages). |
| `role="menuitemcheckbox"` | A tick item. `aria-checked="true"` starts it ticked. |
| `role="menuitemradio"` in `xz-menu__group` | Dot items; one in the group is picked. Give the group an `aria-label`. |
| `xz-menu__separator` | A line between groups of items. |
| `data-xz-shortcut="mod+o"` | Shows the key label (Ctrl O, or ⌘O on Apple devices) and sets `aria-keyshortcuts`. The menu does not run the shortcut; your page does. |
| `data-action` | The name sent with the event. The item's words are used without it. |
| `xz:action` | Fires on every choice, with `event.detail.action`, `item` and, for ticks and dots, `checked`. |
| `element.xzMenubar` | `open('File')` and `close()`. |
