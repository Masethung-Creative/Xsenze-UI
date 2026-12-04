# Reasoning

Components › AI. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/reasoning.html

What an assistant thought before it answered, folded under one line such as "Thought for 6 seconds". People who want to check the answer can open it; everyone else reads the answer. It is a `details` element, so it opens and closes without the script.

```html
<div class="xz-message xz-message--assistant" style="max-width: 40rem">
  <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
  <div class="xz-message__body">
    <details class="xz-reasoning">
      <summary><span class="xz-reasoning__label">Thought for 6 seconds</span></summary>
      <div class="xz-reasoning__body">
        <p>The learner asks whether they can sit the final test. The rule is 75% attendance and the fee paid up to date.</p>
        <p>Attendance is 81%, above the line. The second instalment of ₹12,500 was due on 26 November and is not paid, so the answer is no, until it is paid.</p>
      </div>
    </details>
    <div class="xz-message__bubble xz-prose xz-prose--sm"><p>Not yet. Your attendance is fine at 81%, but the second instalment of <strong>₹12,500</strong> is still due. Once it is paid, you can book a test slot from <em>Exams</em>.</p></div>
  </div>
</div>
```

In a chat, a streamed reply shows its reasoning as it arrives: `reply.reason(text)` opens a folded "Thinking…" line that shimmers, and it changes to "Thought for 4 seconds" when the answer starts. The live example is under [Tool steps](https://xsenze-ui.vercel.app/docs/components/tool-steps.html).

| Class or attribute | Use |
| --- | --- |
| `details.xz-reasoning` | The folded reasoning, above the answer in `xz-message__body`, or anywhere else. |
| `xz-reasoning__label` | The words in the `summary`. Add `xz-shimmer` while the assistant is still thinking. |
| `xz-reasoning__body` | The reasoning itself, in paragraphs or a list. |
| `reply.reason(text)` | On a streamed reply from `xzChat.stream()`: adds reasoning text as it arrives. It ends by itself at the first `append()` or at `done()`. |
