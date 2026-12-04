# Page transitions

Effects › Page parts. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/page-transitions.html

When someone follows a link to another page of your site, the browser animates the change: the old page goes and the new one arrives. A photo or a title that is on both pages can move from its place on one to its place on the other. It needs no script, only one small stylesheet on each page, and pages change as usual in browsers without it or for anyone who asks for less motion.

> See also: The [page cover](https://xsenze-ui.vercel.app/docs/effects/page-cover.html) joins pages with a cover that wipes over them, in every browser, using the effects script; this one uses the browser's own view transitions, in Chrome, Edge and Safari.

```html
<div class="xz-card" style="max-width: 32rem; margin-inline: auto">
  <div class="xz-card__body xz-stack xz-gap-3">
    <p class="xz-overline" style="margin: 0">Three linked pages</p>
    <p style="margin: 0">A small school site: Home, Courses, and one course whose photo and title move into place. Pick Fade, Slide, Rise or Zoom at the foot of each page, then follow the links and use Back.</p>
    <p style="margin: 0"><a class="xz-btn xz-btn--primary" href="../templates/transitions/index.html" target="_blank" rel="noopener"><i data-xz-icon="external-link" data-size="sm"></i>Open the demo</a></p>
  </div>
</div>
```

## Add it to a site

Load `xsenze-transitions.min.css` on every page that should animate, and pick the kind on `<html>`. Both pages of a change need the stylesheet. Put the stylesheets before any script in `<head>`, and add the `expect` line after them, pointing at your main content: without it, some changes are skipped when the new page is slow to arrive.

```html
<html lang="en" data-xz-transition="slide">
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Masethung-Creative/Xsenze-UI@v0.15.0/dist/xsenze-transitions.min.css">
  <!-- After the stylesheets: shows the new page once its main content is in -->
  <link rel="expect" href="#main" blocking="render">
  <!-- Optional: Slide goes the other way when someone goes Back -->
  <script>
    addEventListener('pagereveal', (e) => {
      const a = window.navigation?.activation;
      if (e.viewTransition && a?.navigationType === 'traverse' && a.from && a.entry.index < a.from.index) e.viewTransition.types.add('back');
    });
  </script>
</head>
```

To move one element from page to page, give it the same `view-transition-name` on both, once per page:

```html
<!-- courses.html -->
<img src="data-club.jpg" alt="" style="view-transition-name: course-photo">
<!-- course.html -->
<img src="data-club.jpg" alt="The Data club at work" style="view-transition-name: course-photo">
```

| Attribute or property | Use |
| --- | --- |
| `data-xz-transition` | On `<html>`: `fade`, `slide` (from the end side; the other way on Back and in right-to-left pages), `rise` or `zoom`. Without it, pages cross-fade. |
| `view-transition-name` | On an element that is on both pages, with the same name, used once per page: it moves between its two places. |
| `--xz-page-time` | On `<html>`: how long the change takes (0.32s). |
| `data-xz-motion="off"` | Set by the kit's motion button: no animation. |

It works only between pages of the same site. The file is about half a kilobyte, gzipped. Keep the change short: people move between pages often, and a slow change makes a site feel slow.
