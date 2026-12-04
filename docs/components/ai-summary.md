# AI label and summary

Components › AI. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/ai-summary.html

Say plainly when words were written by AI. The label goes beside anything an assistant wrote; the summary is a short AI overview at the top of a record, a report or a long thread, with its sources and a way to say whether it helped.

```html
<div class="xz-stack xz-gap-4" style="width: 100%; max-width: 40rem">
  <div class="xz-row">
    <span class="xz-ai-label"><i data-xz-icon="sparkles" data-size="xs"></i>Written by AI</span>
    <span class="xz-ai-label xz-ai-label--box"><i data-xz-icon="sparkles" data-size="xs"></i>AI summary</span>
  </div>
  <section class="xz-ai-summary" aria-labelledby="ai-summary-title">
    <div class="xz-ai-summary__head">
      <h3 class="xz-ai-summary__title" id="ai-summary-title">This week in Batch B-14</h3>
      <span class="xz-ai-label xz-ai-label--box"><i data-xz-icon="sparkles" data-size="xs"></i>AI summary</span>
    </div>
    <ul class="xz-small" style="margin: 0; padding-inline-start: 1.25rem">
      <li>Attendance fell from 88% to 79%, mostly on Wednesday's evening class.</li>
      <li>6 learners have the second instalment due; reminders went out on Monday.</li>
      <li>Average quiz score rose to 72%, with Pivot tables the hardest topic.</li>
    </ul>
    <ol class="xz-sources" aria-label="Sources"><li><a href="#ai-summary">Attendance register</a></li><li><a href="#ai-summary">Fee ledger</a></li><li><a href="#ai-summary">Quiz results</a></li></ol>
    <div class="xz-ai-summary__foot">
      <span>Made from this week's records at 9:00 am. Check before you act on it.</span>
      <span class="xz-message__actions">
        <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-pressed="false" aria-label="Helpful" data-doc-press><i data-xz-icon="thumbs-up" data-size="sm"></i></button>
        <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" aria-pressed="false" aria-label="Not helpful" data-doc-press><i data-xz-icon="thumbs-down" data-size="sm"></i></button>
      </span>
    </div>
  </section>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `xz-ai-label` | "Written by AI" in the second accent colour, with the `sparkles` icon. `--box` puts it in a soft box. |
| `xz-ai-summary` | The summary card, with `aria-labelledby` pointing at its title. Parts: `__head`, `__title` and `__foot` for when it was made and the feedback buttons. |
| `xz-sources` | The records it was made from, as under a chat reply. |
