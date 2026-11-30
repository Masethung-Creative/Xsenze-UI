# Command palette

Components › Menus. Page with live previews: https://xsenze-ui.vercel.app/docs/components/command-palette.html

A search box in a dialog that finds pages and runs actions as people type. In an app it usually opens with Ctrl+K (⌘K on Apple devices); this demo opens from its button only, because Ctrl+K already opens the docs search. Typing ranks the best matches first, so "new inv" finds "New invoice", and recent picks come back at the top.

> See also: Part of the [menus family](https://xsenze-ui.vercel.app/docs/components/menu.html#menu--family): every menu side by side.

```html
<button class="xz-btn" type="button" data-xz-open="#palette-demo"><i data-xz-icon="command" data-size="sm"></i>Open the palette</button>
<dialog id="palette-demo" data-xz-command data-xz-shortcut="none" data-xz-recent="docs-demo" aria-label="Command menu">
  <ul class="xz-command-palette__source" hidden>
    <li data-group="Pages" data-href="#command-palette" data-icon="layout-dashboard" data-pin>Dashboard</li>
    <li data-group="Pages" data-href="#command-palette" data-icon="users" data-pin>Learners</li>
    <li data-group="Pages" data-href="#command-palette" data-icon="receipt" data-pin>Invoices</li>
    <li data-group="Actions" data-action="new-invoice" data-icon="plus" data-keywords="bill create" data-kbd="N">New invoice</li>
    <li data-group="Actions" data-action="new-learner" data-icon="plus" data-keywords="student add enrol">New learner</li>
    <li data-group="Actions" data-action="theme" data-icon="moon" data-keywords="dark light mode">Switch theme</li>
    <li data-group="Learners" data-href="#command-palette" data-meta="B-14">Ananya Iyer</li>
    <li data-group="Learners" data-href="#command-palette" data-meta="B-12">Rohan Deshmukh</li>
  </ul>
</dialog>
```

Handle actions with the `xz:command` event, or open a palette from JavaScript with your own items:

```text
document.addEventListener('xz:command', (e) => {
  if (e.detail.action === 'theme') Xsenze.theme.toggle();
});

const item = await Xsenze.command.open({
  placeholder: 'Find a learner',
  items: [{ label: 'Ananya Iyer', group: 'Learners', href: '/learners/14', meta: 'B-14' }],
  providers: [async (q, { signal }) => (await fetch('/api/find?q=' + q, { signal })).json()],
});
```

| Attribute or option | What it does |
| --- | --- |
| `dialog[data-xz-command]` | The palette. Open it with a button that has `data-xz-open="#id"`, or the shortcut. |
| `.xz-command-palette__source > li` | Items. `data-group`, `data-href` or `data-action`, `data-icon`, `data-meta`, `data-keywords`, `data-kbd`, and `data-pin` to show the item before anything is typed. |
| `data-xz-shortcut="mod+k"` | The keyboard shortcut. `mod` is Ctrl, or ⌘ on Apple devices. `none` turns it off. It does nothing while someone is typing in a field. |
| `data-xz-command-url` | Also ask your server, with `{q}` in the address. Expects `[{ label, group, href, meta }]`; older requests are cancelled. |
| `data-xz-recent="name"` `data-xz-max` | Remember recent picks on this device, and the most results to show (50). |
| `Xsenze.command.open(options)` | Opens a palette with `items` and `providers`; returns a promise of the chosen item, or `null`. `Xsenze.command.register()` adds items to a palette in the page. |
| `xz:command` | Fires when an item is chosen, with `item`, `query` and `action`. Call `preventDefault()` to stop the link from opening. |
