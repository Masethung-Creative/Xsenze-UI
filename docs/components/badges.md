# Badges, tags, chips

Components › Labels and status. Page with live previews: https://xsenze-ui.vercel.app/docs/components/badges.html

Three small labels with three different jobs. A **badge** shows status and cannot be clicked. A **tag** names a category. A **chip** is a control: it can be selected or removed.

```html
<span class="xz-badge xz-badge--success">Paid</span>
```

## Every status mark

## Badges

Never rely on colour alone. The text carries the meaning; the colour supports it.

```html
<span class="xz-badge">Draft</span>
<span class="xz-badge xz-badge--accent">New</span>
<span class="xz-badge xz-badge--success">Paid</span>
<span class="xz-badge xz-badge--warning">Due in 3 days</span>
<span class="xz-badge xz-badge--danger">Overdue</span>
<span class="xz-badge xz-badge--info">In review</span>
<span class="xz-badge xz-badge--solid">Pro</span>
```

```html
<span class="xz-badge xz-badge--dot xz-badge--success">Active</span>
<span class="xz-badge xz-badge--dot xz-badge--warning">On hold</span>
<span class="xz-badge xz-badge--dot xz-badge--danger">Suspended</span>
<span class="xz-badge xz-badge--dot">Archived</span>
<span class="xz-badge xz-badge--count xz-badge--solid">8</span>
<span class="xz-badge xz-badge--count">24</span>
<span class="xz-badge xz-badge--count xz-badge--danger">99+</span>
```

## Tags

```html
<span class="xz-tag">python</span>
<span class="xz-tag">data-science</span>
<span class="xz-tag"><i data-xz-icon="tag" data-size="xs"></i>beginner</span>
<a class="xz-tag" href="#badges">weekend-batch</a>
```

## Chips

A toggle chip is a `button` with `aria-pressed`. A removable chip is a `span` with a remove button inside.

```html
<button class="xz-chip" type="button" aria-pressed="true">All</button>
<button class="xz-chip" type="button" aria-pressed="false">Live classes</button>
<button class="xz-chip" type="button" aria-pressed="false">Recorded</button>
<button class="xz-chip" type="button" aria-pressed="false"><i data-xz-icon="star" data-size="sm"></i>Top rated</button>
<button class="xz-chip" type="button" disabled>Offline</button>
```

```html
<span class="xz-chip">Bengaluru <button class="xz-chip__remove" type="button" data-xz-dismiss aria-label="Remove Bengaluru"><i data-xz-icon="x" data-size="xs"></i></button></span>
<span class="xz-chip">Chennai <button class="xz-chip__remove" type="button" data-xz-dismiss aria-label="Remove Chennai"><i data-xz-icon="x" data-size="xs"></i></button></span>
<span class="xz-chip">Fee under ₹25,000 <button class="xz-chip__remove" type="button" data-xz-dismiss aria-label="Remove fee filter"><i data-xz-icon="x" data-size="xs"></i></button></span>
```

## Keyboard keys

Show a key or a shortcut with `kbd.xz-kbd`. Keys pressed together go in `xz-kbd-group` with a plus between them. Write the key as it is printed on the keyboard.

```html
<kbd class="xz-kbd">Esc</kbd>
<kbd class="xz-kbd">Enter</kbd>
<span class="xz-kbd-group"><kbd class="xz-kbd">Ctrl</kbd>+<kbd class="xz-kbd">K</kbd></span>
<span class="xz-kbd-group"><kbd class="xz-kbd">Shift</kbd>+<kbd class="xz-kbd">Enter</kbd></span>
<span class="xz-small">Press <kbd class="xz-kbd">/</kbd> to search</span>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-kbd` `xz-kbd-group` | A key on `kbd`, and keys pressed together. |
| `xz-badge` | Neutral status. Colours: `--accent` `--success` `--warning` `--danger` `--info` `--solid`. |
| `xz-badge--dot` `xz-badge--count` | Leading dot. Centred number. |
| `xz-tag` | Monospace category label. Use `a` to make it a link. |
| `xz-chip` + `aria-pressed` | Toggle chip. The script flips `aria-pressed` on click. |
| `xz-chip__remove` + `data-xz-dismiss` | Removes the chip from the page. |
