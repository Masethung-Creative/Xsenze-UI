# Tool steps

Components › AI. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/tool-steps.html

What an assistant did to answer: each search, look-up or action as a step with its state, in words and a mark. A step with more to show opens to its input and result. Use it inside a reply, or on its own for a longer task.

```html
<ol class="xz-tool-steps" aria-label="Steps" style="width: 100%; max-width: 36rem">
  <li class="xz-tool-step" data-state="done">
    <details>
      <summary><span class="xz-tool-step__title">Searched the fee records</span> <span class="xz-tool-step__meta">Done · 0.4 s</span></summary>
      <div class="xz-tool-step__detail"><pre>find_dues({ "class": "8", "month": "2026-11" })</pre><p>6 students, ₹54,000 due.</p></div>
    </details>
  </li>
  <li class="xz-tool-step" data-state="done"><div><span class="xz-tool-step__title">Read the late-fee rule</span> <span class="xz-tool-step__meta">Done · 0.2 s</span></div></li>
  <li class="xz-tool-step" data-state="failed"><div><span class="xz-tool-step__title">Opened the October report</span> <span class="xz-tool-step__meta">Failed · locked by the accountant</span></div></li>
  <li class="xz-tool-step" data-state="waiting"><div><span class="xz-tool-step__title">Send 6 reminders on WhatsApp</span> <span class="xz-tool-step__meta">Waiting for you</span></div></li>
  <li class="xz-tool-step" data-state="running"><div><span class="xz-tool-step__title">Drafting the summary for the office</span> <span class="xz-tool-step__meta">Running</span></div></li>
  <li class="xz-tool-step" data-state="pending"><div><span class="xz-tool-step__title">Email the summary</span> <span class="xz-tool-step__meta">Not started</span></div></li>
</ol>
```

## In a streamed reply

`reply.step({ id, title, state })` adds a step above the answer, and the same `id` changes it later. Screen readers hear a step that fails or waits for the person; the rest stay quiet, and the answer is read once at the end.

```html
<div style="width: 100%; max-width: 42rem">
  <div class="xz-row" style="margin-bottom: var(--xz-space-3)"><button class="xz-btn xz-btn--sm" type="button" id="steps-run"><i data-xz-icon="play" data-size="sm"></i>Ask who has not paid</button></div>
  <section class="xz-chat" data-xz-chat aria-label="Office assistant" id="steps-chat" style="--xz-chat-height: 24rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
    <ol class="xz-chat__list">
      <li class="xz-message xz-message--assistant">
        <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
        <div class="xz-message__body"><div class="xz-message__bubble xz-prose xz-prose--sm"><p>Ask me about fees, attendance or results for your classes.</p></div></div>
      </li>
    </ol>
  </section>
</div>
```

```text
const reply = chat.xzChat.stream({ avatar: Xsenze.icon('bot', { size: 'sm' }) });
reply.reason('The office wants the students of Class 8 with fees due…');
reply.step({ id: 'dues', title: 'Searched the fee records', state: 'running' });
reply.step({ id: 'dues', state: 'done', meta: '0.4 s', detail: '<p>6 students, ₹54,000 due.</p>' });
reply.append('Six students in Class 8 …');
reply.done(html);
```

| Class or attribute | Use |
| --- | --- |
| `ol.xz-tool-steps` | The list, with an `aria-label`. |
| `xz-tool-step` + `data-state` | One step: `pending`, `running`, `done`, `failed` or `waiting` (for the person). The mark changes with it; say the state in `__meta` as well, so it is not shown by colour and shape alone. |
| `xz-tool-step__title` `__meta` | What the step did, and its state, time or reason. |
| `details` + `xz-tool-step__detail` | For a step with more to show: its input in a `pre`, and what came back. |
| `reply.step({ id, title, state, meta, detail })` | On a streamed reply: adds a step, or changes the one with that `id`. `meta` goes after the state's words. `detail` is HTML, cleaned unless `trusted: true`. |
