# Chat and AI

Components › AI. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/chat.html

A message list and a prompt box, for a help desk, a mentor chat or an AI assistant. People's messages sit in a filled bubble. Replies read as plain text with the kit's prose styles, so lists, code and links in an answer look right. The kit runs the list and the box; your page sends the message and writes the reply.

The chat and the quiz live in the apps files: load `xsenze-apps.min.css` after the main stylesheet and `xsenze-apps.min.js` after the main script, on the pages that use them.

```html
<section class="xz-chat" data-xz-chat aria-label="Course helper" id="chat-demo" style="max-width: 42rem; --xz-chat-height: 24rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <ol class="xz-chat__list">
    <li class="xz-message xz-message--assistant">
      <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
      <div class="xz-message__body">
        <div class="xz-message__bubble xz-prose xz-prose--sm"><p>Namaste! I can help with fees, class times and certificates.</p></div>
      </div>
    </li>
    <li class="xz-message xz-message--user">
      <div class="xz-message__body">
        <div class="xz-message__bubble">When is the next live class?</div>
        <div class="xz-message__meta"><time datetime="2026-11-17T10:40">10:40 am</time></div>
      </div>
    </li>
    <li class="xz-message xz-message--assistant">
      <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
      <div class="xz-message__body">
        <div class="xz-message__bubble xz-prose xz-prose--sm"><p>Your next live class is <strong>DAX measures</strong>, on Wednesday 18 November at 6:30 pm. Before it:</p><ul><li>Finish Lesson 7, Pivot tables.</li><li>Download the sales workbook from Module 2.</li></ul></div>
        <ul class="xz-sources" aria-label="Sources"><li><a href="#calendar">Batch B-14 schedule</a></li><li><a href="#tree-view">Module 2 notes</a></li></ul>
        <div class="xz-message__actions">
          <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-copy-message aria-label="Copy reply"><i data-xz-icon="copy" data-size="sm"></i></button>
          <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-feedback="up" aria-pressed="false" aria-label="Good reply"><i data-xz-icon="thumbs-up" data-size="sm"></i></button>
          <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-feedback="down" aria-pressed="false" aria-label="Poor reply"><i data-xz-icon="thumbs-down" data-size="sm"></i></button>
          <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-retry aria-label="Write the reply again"><i data-xz-icon="refresh-cw" data-size="sm"></i></button>
        </div>
      </div>
    </li>
  </ol>
  <div class="xz-chat__suggestions">
    <button class="xz-chip" type="button" data-xz-suggest>When is my next fee due?</button>
    <button class="xz-chip" type="button" data-xz-suggest>How do I get my certificate?</button>
  </div>
  <form class="xz-prompt" data-xz-prompt data-xz-dropzone action="#chat" method="post" id="chat-prompt">
    <ul class="xz-dropzone__list"></ul>
    <label class="xz-sr-only" for="chat-message">Message</label>
    <textarea id="chat-message" name="message" rows="1" placeholder="Ask about fees, classes or certificates"></textarea>
    <div class="xz-prompt__bar">
      <label class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-prompt__attach"><input class="xz-sr-only" type="file" name="files" multiple accept=".pdf,image/*"><i data-xz-icon="paperclip" data-size="sm"></i><span class="xz-sr-only">Attach files</span></label>
      <button class="xz-btn xz-btn--primary xz-btn--icon xz-btn--sm" type="submit" aria-label="Send"><i data-xz-icon="send" data-size="sm"></i></button>
    </div>
  </form>
</section>
```

Enter sends and Shift+Enter adds a line. On phones Enter adds a line, because Send is on screen. Enter never sends while an input method is still building a word, as when typing Hindi or Tamil. Screen readers hear each finished reply once, not word by word.

## Answer on the page

Without `preventDefault()` the form posts like any form, so a chat works before your script does.

```text
const form = document.querySelector('#chat-prompt');
const chat = document.querySelector('#chat-demo').xzChat;

form.addEventListener('xz:send', async (event) => {
  event.preventDefault();               // answer here; the box clears
  chat.add({ role: 'user', text: event.detail.text });
  chat.typing(true);
  form.xzPrompt.busy(true);              // Send becomes Stop
  const reply = chat.stream();
  for await (const piece of askYourServer(event.detail.text)) reply.append(piece);
  reply.done();                          // read out once, here
  form.xzPrompt.busy(false);
});
```

## Chats between people: bubbles, notes, files and reactions

For a teacher and a learner, or a batch group, `xz-chat--bubbles` puts every message in a bubble, with the sender's name above it. Notes mark a day, a status or a word from the system. Files sit under a message as file cards, and reactions toggle and count. Several messages in a row from one side share one avatar and sit closer together.

```html
<section class="xz-chat xz-chat--bubbles" data-xz-chat aria-label="Batch B-14 group" id="chat-people" style="max-width: 42rem; --xz-chat-height: 26rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
  <ol class="xz-chat__list">
    <li class="xz-chat__note xz-chat__note--line">Yesterday</li>
    <li class="xz-message xz-message--assistant">
      <span class="xz-message__avatar" aria-hidden="true">MI</span>
      <div class="xz-message__body">
        <span class="xz-message__author" aria-hidden="true">Meera Iyer, mentor</span>
        <p class="xz-sr-only">Meera Iyer said:</p>
        <div class="xz-message__bubble">Here are the notes for tomorrow's class. Read pages 4 to 9 before you join.</div>
        <ul class="xz-files"><li><a class="xz-file" href="#chat--people"><span class="xz-file__icon"><i data-xz-icon="file-text" data-size="sm"></i></span><span class="xz-file__body"><span class="xz-file__name">Week 3 notes.pdf</span><span class="xz-file__meta">PDF · 1.2 MB</span></span></a></li></ul>
        <div class="xz-reactions" role="group" aria-label="Reactions"><button class="xz-reaction" type="button" aria-pressed="false" data-xz-react="thanks">🙏 <span class="xz-reaction__count">12</span></button><button class="xz-reaction" type="button" aria-pressed="true" data-xz-react="like">👍 <span class="xz-reaction__count">5</span></button></div>
        <div class="xz-message__meta"><time datetime="2026-11-17T18:05">6:05 pm</time></div>
      </div>
    </li>
    <li class="xz-chat__note"><i data-xz-icon="user" data-size="sm"></i><span>Rohan Kulkarni joined the group</span></li>
    <li class="xz-chat__note xz-chat__note--line">Today</li>
    <li class="xz-message xz-message--user">
      <div class="xz-message__body">
        <p class="xz-sr-only">You said:</p>
        <div class="xz-message__bubble">Thank you! Is the quiz on Saturday open book?</div>
      </div>
    </li>
    <li class="xz-message xz-message--user">
      <div class="xz-message__body">
        <p class="xz-sr-only">You said:</p>
        <div class="xz-message__bubble">And can we use Excel?</div>
        <div class="xz-message__meta"><time datetime="2026-11-18T09:12">9:12 am</time></div>
      </div>
    </li>
    <li class="xz-message xz-message--assistant">
      <span class="xz-message__avatar" aria-hidden="true">MI</span>
      <div class="xz-message__body">
        <span class="xz-message__author" aria-hidden="true">Meera Iyer, mentor</span>
        <p class="xz-sr-only">Meera Iyer said:</p>
        <div class="xz-message__bubble">Yes to both. Bring your workbook from Module 2.</div>
        <div class="xz-message__meta"><time datetime="2026-11-18T09:20">9:20 am</time></div>
      </div>
    </li>
    <li class="xz-chat__note xz-chat__note--box"><i data-xz-icon="info" data-size="sm"></i><span>Messages in this group are kept for the length of the course.</span></li>
  </ol>
</section>
```

## Long messages, earlier messages and jumping to one

With `data-xz-fold` on the chat, or on one message, a long message folds behind "Show more". `xzChat.prepend()` adds earlier messages above the others without moving the ones being read, for a "Load earlier messages" button. `xzChat.jumpTo(id)` scrolls to a message and marks it for a moment, as when a search result is opened. `typing(true, 'Checking the timetable…')` shows a line of status in place of the dots.

```html
<div style="width: 100%; max-width: 42rem">
  <div class="xz-row" style="margin-bottom: var(--xz-space-3)">
    <button class="xz-btn xz-btn--sm" type="button" id="chat-earlier"><i data-xz-icon="history" data-size="sm"></i>Load earlier messages</button>
    <button class="xz-btn xz-btn--sm" type="button" id="chat-jump"><i data-xz-icon="search" data-size="sm"></i>Jump to the fee question</button>
    <button class="xz-btn xz-btn--sm" type="button" id="chat-status"><i data-xz-icon="loader-circle" data-size="sm"></i>Show a status line</button>
  </div>
  <section class="xz-chat" data-xz-chat data-xz-fold aria-label="Help history" id="chat-history" style="--xz-chat-height: 20rem; border: 1px solid var(--xz-border); border-radius: var(--xz-radius-surface)">
    <ol class="xz-chat__list">
      <li class="xz-message xz-message--user" id="chat-q-fee"><div class="xz-message__body"><p class="xz-sr-only">You said:</p><div class="xz-message__bubble">How is the course fee split?</div></div></li>
      <li class="xz-message xz-message--assistant">
        <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
        <div class="xz-message__body">
          <p class="xz-sr-only">Assistant said:</p>
          <div class="xz-message__bubble xz-prose xz-prose--sm"><p>The fee for Data Analytics is <strong>₹37,500</strong>, paid in three instalments:</p><ol><li>₹12,500 when you join.</li><li>₹12,500 on 26 November.</li><li>₹12,500 on 26 December.</li></ol><p>Each payment gets a GST invoice by email. You can pay by UPI, card or net banking from <em>Fees</em> in your dashboard. If a payment fails, nothing is charged and you can try again straight away. Paying the whole fee at once saves ₹2,500.</p><p>Scholarships of up to 50% are open to learners from partner colleges; ask your mentor for the form.</p></div>
        </div>
      </li>
      <li class="xz-message xz-message--user"><div class="xz-message__body"><p class="xz-sr-only">You said:</p><div class="xz-message__bubble">Thanks. And when is the next class?</div></div></li>
      <li class="xz-message xz-message--assistant">
        <span class="xz-message__avatar" aria-hidden="true"><i data-xz-icon="bot" data-size="sm"></i></span>
        <div class="xz-message__body"><p class="xz-sr-only">Assistant said:</p><div class="xz-message__bubble xz-prose xz-prose--sm"><p>Wednesday 18 November at 6:30 pm: <strong>DAX measures</strong>.</p></div></div>
      </li>
    </ol>
  </section>
</div>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-chat--bubbles` + `xz-message__author` | Every message in a bubble, with the sender's name above, for chats between people. |
| `xz-chat__note` | A note in the list. `--line` for a day line, `--box` for a framed note; `--success`, `--warning`, `--danger` colour its icon. |
| `xz-files` + `xz-file` | Files on a message, as [file cards](https://xsenze-ui.vercel.app/docs/forms/upload.html#upload--file-card). |
| `xz-reactions` + `xz-reaction` | Buttons with `aria-pressed` and an `__count`. They toggle, count and fire `xz:react` with `reaction`, `on` and `message`. |
| `data-xz-fold` | On the chat or a message: long messages fold after `--xz-chat-fold` (14rem) behind "Show more". |
| `data-xz-chat` | On a `section` with an `aria-label`, around the list, the suggestions and the prompt form. |
| `xz-chat__list` | The `ol` of messages. It scrolls inside `--xz-chat-height` (28rem), and a "Jump to latest" button shows when a message arrives while someone is reading above. |
| `xz-message--user` `--assistant` | One message. Parts: `__avatar`, `__body`, `__bubble`, `__meta` and `__actions`. Give reply bubbles `xz-prose xz-prose--sm`. |
| `--xz-chat-user-bg` `--xz-chat-user-text` | Colours of people's bubbles, set on the chat. |
| `xz-sources` | Numbered links under a reply, to the pages it came from. |
| `data-xz-copy-message` `data-xz-feedback="up"` `data-xz-retry` | Buttons in `xz-message__actions`. Copy copies the reply. Feedback buttons toggle and fire `xz:feedback` with `value` (`up`, `down` or `null`). Retry fires `xz:retry`. |
| `data-xz-suggest` | A suggestion button. It sends its text, or the attribute's value. |
| `form[data-xz-prompt]` | The prompt box: a `textarea` and an `xz-prompt__bar` with the Send button. It grows up to `data-xz-max-rows` lines (8). |
| `data-xz-dropzone` | On the prompt form, with a file input in the bar: attachments show above the text and can be dropped on the box. |
| `xz:send` | Fires on the form with `event.detail.text` and `files`. |
| `form.xzPrompt` | `value`, `clear()`, `focus()` and `busy(true)`, which turns Send into Stop until `busy(false)`. Stop fires `xz:stop`. |
| `element.xzChat` | `add({role, text, html, author, avatar, time, files, id})`, `stream()` with `append(text)` and `done(html)`, `typing(true)` or `typing(true, 'status')`, `note({text, icon, tone, line, box})`, `prepend(messages)`, `jumpTo(idOrElement)` and `scrollToEnd()`. HTML is cleaned first unless you add `trusted: true`. A streamed reply also takes `reason(text)` and `step({id, title, state})`: see [Reasoning](https://xsenze-ui.vercel.app/docs/components/reasoning.html) and [Tool steps](https://xsenze-ui.vercel.app/docs/components/tool-steps.html). |
