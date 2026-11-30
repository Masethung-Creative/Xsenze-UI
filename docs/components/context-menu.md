# Context menu

Components › Menus. Page with live previews: https://xsenze-ui.vercel.app/docs/components/context-menu.html

Actions for one item, opened with a right click, a long press on touch screens, or the Menu key (Shift+F10) from the keyboard. Every action in it must also be reachable another way, such as a row's actions button, because many people never right click.

> See also: Part of the [menus family](https://xsenze-ui.vercel.app/docs/components/menu.html#menu--family): every menu side by side.

```html
<div class="xz-card xz-context-target" data-xz-context-menu="#ctx-file" id="ctx-demo" aria-label="Fee receipt, November 2026. Right click or press Shift+F10 for actions.">
  <div class="xz-card__body xz-row">
    <i data-xz-icon="file-text"></i>
    <div class="xz-grow"><strong>Fee receipt, November 2026.pdf</strong><p class="xz-small xz-text-muted">Right click, long press or press Shift+F10</p></div>
  </div>
</div>
<ul class="xz-menu__list" id="ctx-file" hidden>
  <li><button class="xz-menu__item" type="button" data-action="open"><i data-xz-icon="eye" data-size="sm"></i>Open<span class="xz-menu__shortcut">Enter</span></button></li>
  <li><button class="xz-menu__item" type="button" data-action="download"><i data-xz-icon="download" data-size="sm"></i>Download</button></li>
  <li><button class="xz-menu__item" type="button" data-action="share"><i data-xz-icon="share-2" data-size="sm"></i>Share with learner</button></li>
  <li class="xz-menu__separator" role="separator"></li>
  <li><button class="xz-menu__item xz-menu__item--danger" type="button" data-action="delete"><i data-xz-icon="trash-2" data-size="sm"></i>Delete<span class="xz-menu__shortcut">Del</span></button></li>
</ul>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-context-menu="#id"` | On the item. Points to a `.xz-menu__list` that is hidden. Many items can share one list. |
| `data-action` | On each menu item. Sent in the event. |
| `xz:action` | Fires on the item with `event.detail.action`. |
| `xz-menu__shortcut` | Keyboard shortcut text on the right of an item. |
