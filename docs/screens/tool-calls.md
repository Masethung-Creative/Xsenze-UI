# Tool calls

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/tool-calls.html

What the assistant did to answer: each step as a card with its name, what it asked for and its result, done, waiting or failed.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 44rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">What the assistant did</h1><p class="xz-page-header__text">Each step it took to answer, with what it read and what came back.</p></div>
    </div>
    <article class="xz-card">
      <div class="xz-card__body xz-stack xz-gap-3">
        <div class="xz-row xz-row--between"><span class="xz-row xz-row--nowrap"><i data-xz-icon="search" data-size="sm"></i><strong class="xz-mono">find_dues</strong></span><span class="xz-badge xz-badge--success">Done · 0.4 s</span></div>
        <pre class="xz-code" style="margin: 0; padding: var(--xz-space-3); white-space: pre-wrap">{ "class": "8", "month": "2026-11" }</pre>
        <p class="xz-small xz-text-muted" style="margin: 0">Found 6 students, ₹54,000 due.</p>
      </div>
    </article>
    <article class="xz-card">
      <div class="xz-card__body xz-stack xz-gap-3">
        <div class="xz-row xz-row--between"><span class="xz-row xz-row--nowrap"><i data-xz-icon="send" data-size="sm"></i><strong class="xz-mono">send_reminder</strong></span><span class="xz-badge xz-badge--warning">Waiting for you</span></div>
        <pre class="xz-code" style="margin: 0; padding: var(--xz-space-3); white-space: pre-wrap">{ "to": 6, "channel": "whatsapp", "language": "hi" }</pre>
        <p class="xz-small xz-text-muted" style="margin: 0">Needs your approval before anything is sent.</p>
      </div>
    </article>
    <article class="xz-card xz-card--muted">
      <div class="xz-card__body xz-stack xz-gap-2">
        <div class="xz-row xz-row--between"><span class="xz-row xz-row--nowrap"><i data-xz-icon="file-text" data-size="sm"></i><strong class="xz-mono">read_report</strong></span><span class="xz-badge xz-badge--danger">Failed</span></div>
        <p class="xz-small" style="margin: 0">The October report is locked by the accountant. <a class="xz-link" href="#">Ask for access</a></p>
      </div>
    </article>
  </div>
</div>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
