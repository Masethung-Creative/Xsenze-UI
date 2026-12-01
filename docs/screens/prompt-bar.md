# Prompt bar

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/prompt-bar.html

The empty start of an assistant: a short welcome, a large prompt box with an attach button and three suggestions.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 42rem">
    <div class="xz-stack xz-gap-4" style="text-align: center; justify-items: center">
      <i data-xz-icon="bot" data-size="lg" class="xz-text-accent"></i>
      <h1 class="xz-h2" style="margin: 0">What do you need today?</h1>
      <p class="xz-text-muted" style="margin: 0">Ask in English, Hindi or Tamil. It reads your school's records only.</p>
    </div>
    <form class="xz-prompt" data-xz-prompt action="#" method="post">
      <label class="xz-sr-only" for="pb-msg">Ask the assistant</label>
      <textarea id="pb-msg" name="message" rows="2" placeholder="For example: write a fee reminder for Class 10 in Hindi"></textarea>
      <div class="xz-prompt__bar">
        <label class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-prompt__attach"><input class="xz-sr-only" type="file" name="files" accept=".pdf,.xlsx,image/*"><i data-xz-icon="paperclip" data-size="sm"></i><span class="xz-sr-only">Attach a file</span></label>
        <span class="xz-small xz-text-muted" style="margin-inline-end: auto">Uses your school's data</span>
        <button class="xz-btn xz-btn--primary xz-btn--icon xz-btn--sm" type="submit" aria-label="Send"><i data-xz-icon="send" data-size="sm"></i></button>
      </div>
    </form>
    <div class="xz-row" style="justify-content: center"><button class="xz-chip" type="button"><i data-xz-icon="wallet" data-size="sm"></i>Who owes fees</button><button class="xz-chip" type="button"><i data-xz-icon="calendar" data-size="sm"></i>Today's absences</button><button class="xz-chip" type="button"><i data-xz-icon="mail" data-size="sm"></i>Draft a circular</button></div>
  </div>
</div>
```

**Built from** [prompt](https://xsenze-ui.vercel.app/docs/components/chat.html), [chips](https://xsenze-ui.vercel.app/docs/components/badges.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files and the [apps file](https://xsenze-ui.vercel.app/docs/components/chat.html).
