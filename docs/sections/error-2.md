# Error 2

Sections › Error pages. Page with live previews: https://xsenze-ui.vercel.app/docs/sections/error-2.html

Something went wrong on the server: a 500 with a calm line, a retry button and a place for the request id to quote to support.

```html
<main class="xz-error-page__main">
  <p class="xz-error-page__code" aria-hidden="true">500</p>
  <h1 class="xz-error-page__title">Something went wrong on our side</h1>
  <p class="xz-error-page__text">Your work is safe. Try again in a minute. If it keeps happening, <a class="xz-link" href="mailto:support@example.com">contact support</a> and share the reference below.</p>
  <div class="xz-error-page__actions">
    <button class="xz-btn xz-btn--primary xz-btn--lg" type="button" onclick="location.reload()"><i data-xz-icon="refresh-cw"></i> Try again</button>
    <a class="xz-btn xz-btn--lg" href="./dashboard.html">Go to dashboard</a>
  </div>
  <!-- Print the request id and time from your server here. -->
  <p class="xz-error-page__ref">Reference XZ-7F3A-2291 · 15 Nov 2026, 2:30 pm</p>
</main>
```

**Built from** [empty states](https://xsenze-ui.vercel.app/docs/components/empty-states.html), [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [error page templates](https://xsenze-ui.vercel.app/docs/templates.html#errors).
