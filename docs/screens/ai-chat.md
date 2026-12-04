# AI chat

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/ai-chat.html

An assistant that answers from the school's own records, with sources, copy and feedback on each reply, suggestions and a prompt box.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 46rem">
    <section class="xz-chat" data-xz-chat aria-label="Office assistant" style="--xz-chat-height: 26rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
      <ol class="xz-chat__list">
        <li class="xz-message xz-message--assistant"><span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span><div class="xz-message__body"><div class="xz-message__bubble xz-prose xz-prose--sm"><p>Hello Meera. Ask me about dues, attendance or results for any class.</p></div></div></li>
        <li class="xz-message xz-message--user"><div class="xz-message__body"><div class="xz-message__bubble">Which Class 8 students have not paid the November fee?</div><div class="xz-message__meta"><time datetime="2026-12-02T10:12">10:12 am</time></div></div></li>
        <li class="xz-message xz-message--assistant"><span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span><div class="xz-message__body">
          <ol class="xz-tool-steps" aria-label="Steps"><li class="xz-tool-step" data-state="done"><div><span class="xz-tool-step__title">Searched the fee records</span> <span class="xz-tool-step__meta">Done · 0.4 s</span></div></li></ol>
          <div class="xz-message__bubble xz-prose xz-prose--sm"><p><strong>6 of 84</strong> students in Class 8 still owe the November fee, ₹54,000 in all<a class="xz-cite" href="#ai-chat-src-1" aria-label="Source 1: November dues, Class 8">1</a>. Four of them have paid every month until now.</p><ul><li>8A: Kabir Shah, Riya Nair</li><li>8B: Aditya Rao, Fatima Khan, Ishaan Das</li><li>8C: Tara Menon</li></ul></div>
          <ol class="xz-sources" aria-label="Sources"><li><a id="ai-chat-src-1" href="#">November dues, Class 8</a></li></ol>
          <div class="xz-message__actions"><button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-copy-message aria-label="Copy reply"><i data-xz-icon="copy" data-size="sm"></i></button><button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-feedback="up" aria-pressed="false" aria-label="Good reply"><i data-xz-icon="thumbs-up" data-size="sm"></i></button><button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-feedback="down" aria-pressed="false" aria-label="Poor reply"><i data-xz-icon="thumbs-down" data-size="sm"></i></button></div>
        </div></li>
      </ol>
      <div class="xz-chat__suggestions"><button class="xz-chip" type="button" data-xz-suggest>Send them a reminder</button><button class="xz-chip" type="button" data-xz-suggest>Show last month too</button></div>
      <form class="xz-prompt" data-xz-prompt action="#" method="post">
        <label class="xz-sr-only" for="ai-chat-msg">Message</label>
        <textarea id="ai-chat-msg" name="message" rows="1" placeholder="Ask about dues, attendance or results"></textarea>
        <div class="xz-prompt__bar"><button class="xz-btn xz-btn--primary xz-btn--icon xz-btn--sm" type="submit" aria-label="Send"><i data-xz-icon="send" data-size="sm"></i></button></div>
      </form>
    </section>
  </div>
</div>
```

**Built from** [chat and AI](https://xsenze-ui.vercel.app/docs/components/chat.html), [chips](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files and the [apps file](https://xsenze-ui.vercel.app/docs/components/chat.html).
