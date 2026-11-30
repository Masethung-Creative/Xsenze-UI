# Empty states

Components › Messages. Page with live previews: https://xsenze-ui.vercel.app/docs/components/empty-states.html

An empty state says why there is nothing here and what to do next. Write one for each cause: nothing created yet, nothing matches, or something failed.

> See also: Part of the [messages family](https://xsenze-ui.vercel.app/docs/components/alerts.html#alerts--family): every message side by side.

## First use

```html
<div class="xz-empty">
  <div class="xz-empty__icon"><i data-xz-icon="graduation-cap" data-size="lg"></i></div>
  <h4 class="xz-empty__title">No courses yet</h4>
  <p class="xz-empty__text">Create your first course to start enrolling learners. You can add lessons and quizzes later.</p>
  <div class="xz-empty__actions">
    <button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>Create course</button>
    <button class="xz-btn xz-btn--ghost" type="button">Import from CSV</button>
  </div>
</div>
```

## No results

```html
<div class="xz-empty">
  <div class="xz-empty__icon"><i data-xz-icon="search" data-size="lg"></i></div>
  <h4 class="xz-empty__title">No learners match "Kavya R"</h4>
  <p class="xz-empty__text">Check the spelling, or search by mobile number or enrolment ID.</p>
  <div class="xz-empty__actions">
    <button class="xz-btn" type="button">Clear search</button>
  </div>
</div>
```

## Error

```html
<div class="xz-empty" role="alert">
  <div class="xz-empty__icon"><i data-xz-icon="file-warning" data-size="lg"></i></div>
  <h4 class="xz-empty__title">We could not load your invoices</h4>
  <p class="xz-empty__text">This is a problem on our side. Your payments are safe. Try again in a minute.</p>
  <div class="xz-empty__actions">
    <button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="refresh-cw" data-size="sm"></i>Try again</button>
    <button class="xz-btn xz-btn--ghost" type="button">Contact support</button>
  </div>
</div>
```

| Class | What it does |
| --- | --- |
| `xz-empty` | Centred column, 28rem wide at most. |
| `xz-empty__icon` | Boxed icon. Decorative, so no label needed. |
| `xz-empty__title` `__text` | What happened, then what to do. |
| `xz-empty__actions` | One primary action, at most one secondary. |
