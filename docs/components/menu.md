# Dropdown menu

Components › Menus. Page with live previews: https://xsenze-ui.vercel.app/docs/components/menu.html

Use a menu for a short list of actions on one item, such as row actions in a table. It is for actions, not for choosing a value: use a select for that.

## Every menu in the kit

- [Dropdown menu](https://xsenze-ui.vercel.app/docs/components/menu.html)Components
- [Context menu](https://xsenze-ui.vercel.app/docs/components/context-menu.html)Components
- [Command palette](https://xsenze-ui.vercel.app/docs/components/command-palette.html)Components
- [Mega menu](https://xsenze-ui.vercel.app/docs/components/mega-menu.html)Components › Navigation
- [Menu bar](https://xsenze-ui.vercel.app/docs/components/menu-bar.html)Tools

Keyboard: Enter or the Down arrow opens the menu, arrows move between items, Escape closes it and returns focus to the button.

```html
<div class="xz-menu" data-xz-menu>
  <button class="xz-btn" type="button">Actions<i data-xz-icon="chevron-down" data-size="sm"></i></button>
  <ul class="xz-menu__list">
    <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="pencil" data-size="sm"></i>Edit details</button></li>
    <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="copy" data-size="sm"></i>Duplicate</button></li>
    <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="download" data-size="sm"></i>Download invoice</button></li>
    <li role="none"><button class="xz-menu__item" type="button" disabled><i data-xz-icon="share-2" data-size="sm"></i>Share (owner only)</button></li>
    <li class="xz-menu__separator" role="separator"></li>
    <li role="none"><button class="xz-menu__item xz-menu__item--danger" type="button"><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></li>
  </ul>
</div>

<div class="xz-menu xz-menu--end" data-xz-menu>
  <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-label="Account menu"><span class="xz-avatar xz-avatar--sm xz-avatar--accent" aria-hidden="true">AK</span></button>
  <ul class="xz-menu__list">
    <li class="xz-menu__label" role="presentation">Signed in as ananya@example.com</li>
    <li role="none"><a class="xz-menu__item" href="#menu"><i data-xz-icon="user" data-size="sm"></i>Profile</a></li>
    <li role="none"><a class="xz-menu__item" href="#menu"><i data-xz-icon="settings" data-size="sm"></i>Settings</a></li>
    <li class="xz-menu__separator" role="separator"></li>
    <li role="none"><button class="xz-menu__item" type="button"><i data-xz-icon="log-out" data-size="sm"></i>Sign out</button></li>
  </ul>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `data-xz-menu` | On the wrapper. The first `button` inside becomes the trigger. |
| `xz-menu__list` | The panel. Hidden until opened. |
| `xz-menu__item` | A `button` or `a`. `--danger` for destructive actions. |
| `xz-menu__separator` `xz-menu__label` | Divider line. Small heading. |
| `xz-menu--end` | Aligns the panel to the right edge of the trigger. |
| `xz-menu--up` | Opens upward. Added for you when there is no room below. |
