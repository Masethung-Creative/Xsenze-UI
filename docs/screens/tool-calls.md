# Tool calls

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/tool-calls.html

What the assistant did to answer: each step as a card with its name, what it asked for and its result, done, waiting or failed.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 44rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">What the assistant did</h1><p class="xz-page-header__text">Each step it took to answer, with what it read and what came back.</p></div>
    </div>
    <ol class="xz-tool-steps" aria-label="Steps">
      <li class="xz-tool-step" data-state="done">
        <details open>
          <summary><span class="xz-tool-step__title">Searched the fee records</span> <span class="xz-tool-step__meta">Done · 0.4 s</span></summary>
          <div class="xz-tool-step__detail"><pre>find_dues({ "class": "8", "month": "2026-11" })</pre><p>Found 6 students, ₹54,000 due.</p></div>
        </details>
      </li>
      <li class="xz-tool-step" data-state="waiting">
        <details open>
          <summary><span class="xz-tool-step__title">Send a reminder to each parent</span> <span class="xz-tool-step__meta">Waiting for you</span></summary>
          <div class="xz-tool-step__detail"><pre>send_reminder({ "to": 6, "channel": "whatsapp", "language": "hi" })</pre><p>Needs your approval before anything is sent.</p></div>
        </details>
      </li>
      <li class="xz-tool-step" data-state="failed">
        <details>
          <summary><span class="xz-tool-step__title">Read the October report</span> <span class="xz-tool-step__meta">Failed</span></summary>
          <div class="xz-tool-step__detail"><p>The report is locked by the accountant. <a class="xz-link" href="#">Ask for access</a></p></div>
        </details>
      </li>
      <li class="xz-tool-step" data-state="pending"><div><span class="xz-tool-step__title">Email the office a summary</span> <span class="xz-tool-step__meta">Not started</span></div></li>
    </ol>
  </div>
</div>
```

**Built from** [cards](https://xsenze-ui.vercel.app/docs/components/cards.html), [badges](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
