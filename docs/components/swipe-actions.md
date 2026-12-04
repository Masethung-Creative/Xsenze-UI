# Swipe actions

Components › Lists. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/swipe-actions.html

Drag a list row sideways to show the actions behind it, as in a phone's mail app. Let go past half the actions and they stay open; a long swipe runs the action marked for it at once, such as Delete. Tap the row or anywhere else to close it. Try it with a finger, a pen or the mouse.

It lives in the apps files: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script. Without it, the actions are plain buttons at the end of each row.

```html
<ul class="xz-list xz-list--boxed" aria-label="Notices" style="width: min(100%, 26rem)" id="swipe-demo">
  <li class="xz-list__item" data-xz-swipe>
    <span class="xz-list__media"><i data-xz-icon="file-text"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">Fee receipt for December</div><div class="xz-list__text">₹9,000 paid by UPI</div></div>
    <span class="xz-list__meta">9:40</span>
    <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
    <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="bell" data-size="sm"></i>Remind</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
  </li>
  <li class="xz-list__item" data-xz-swipe>
    <span class="xz-list__media"><i data-xz-icon="calendar"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">Parent meeting on Saturday</div><div class="xz-list__text">13 Dec, 9:30 am in Room 12</div></div>
    <span class="xz-list__meta">Yesterday</span>
    <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
    <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="bell" data-size="sm"></i>Remind</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
  </li>
  <li class="xz-list__item" data-xz-swipe>
    <span class="xz-list__media"><i data-xz-icon="book-open"></i></span>
    <div class="xz-list__body"><div class="xz-list__title">Maths homework</div><div class="xz-list__text">Exercise 4.2, due tomorrow</div></div>
    <span class="xz-list__meta">Mon</span>
    <div class="xz-swipe__actions" data-side="start"><button class="xz-swipe__action xz-swipe__action--accent" type="button" data-xz-swipe-full><i data-xz-icon="check-check" data-size="sm"></i>Read</button></div>
    <div class="xz-swipe__actions" data-side="end"><button class="xz-swipe__action" type="button"><i data-xz-icon="bell" data-size="sm"></i>Remind</button><button class="xz-swipe__action xz-swipe__action--danger" type="button" data-xz-swipe-full><i data-xz-icon="trash-2" data-size="sm"></i>Delete</button></div>
  </li>
</ul>
<p class="xz-small xz-text-muted" id="swipe-said" role="status">Swipe a row right to mark it read, or left to delete it.</p>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-swipe` | On a row, such as an `xz-list__item`. |
| `xz-swipe__actions` | A group of buttons, with `data-side="start"` (shown by a swipe towards the end) or `"end"`. A row can have one side or both. |
| `xz-swipe__action` | Each button: an icon and a word. `--accent`, `--success`, `--warning` and `--danger` colour it. |
| `data-xz-swipe-full` | On one action per side: a long swipe, past 60% of the row, runs it. |
| `xz:swipe` | Event with `{ side }` when a side opens (`""` when the row closes). `row.xzSwipe.open('end')` and `.close()` from a script. |

The swipe is never the only way: the actions are real buttons in the row, and moving to one with Tab opens its side, so keyboard and screen reader users reach every action. Escape closes the row. In right-to-left pages the sides swap with the text. One row is open at a time.
