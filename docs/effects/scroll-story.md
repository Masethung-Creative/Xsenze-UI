# Scroll story

Effects › Scroll and sound. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/scroll-story.html

Steps of text scroll past a picture that stays on screen and changes with the step in the middle. On a phone the picture sits on top.

```html
<div data-xz-scroller style="width: 100%; height: 24rem; overflow-y: auto; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <div data-xz-story style="padding-inline: var(--xz-space-6); --xz-story-gap: 12rem">
    <div class="xz-story__media"><img src="media/cover-campus.svg" alt="" class="xz-story__frame" style="width: 100%; border-radius: var(--xz-radius-surface)"><img src="media/cover-design.svg" alt="" class="xz-story__frame" style="width: 100%; border-radius: var(--xz-radius-surface)"><img src="media/cover-analytics.svg" alt="" class="xz-story__frame" style="width: 100%; border-radius: var(--xz-radius-surface)"></div>
    <ol class="xz-story__steps" style="list-style: none; margin: 0">
      <li class="xz-story__step"><h3 class="xz-h4">The campus</h3><p class="xz-text-muted">Twelve acres on the edge of town, with two playgrounds and a garden each class looks after.</p></li>
      <li class="xz-story__step"><h3 class="xz-h4">The studio</h3><p class="xz-text-muted">Art, design and music rooms, open on Saturdays to families as well.</p></li>
      <li class="xz-story__step"><h3 class="xz-h4">The results</h3><p class="xz-text-muted">98% passed the board exams in 2026, and 41 children scored above 90.</p></li>
    </ol>
  </div>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-story` | On the holder. |
| `xz-story__media` | Holds the pictures, which stay on screen. |
| `xz-story__frame` | Each picture, in the same order as the steps. |
| `xz-story__steps` | The list of steps. |
| `xz-story__step` | Each step. |
| `--xz-story-gap` | Space between steps (40vh). |
| `xz:story` | Event with `{ index }` of the step in view. |
| `data-xz-scroller` | On a box that scrolls around the story, when it is not the page, as in this example. |

Without the script every step is at full strength and the first picture shows. Pictures that are not showing are hidden from screen readers.
