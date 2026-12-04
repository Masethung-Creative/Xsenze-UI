# Approval

Components › AI. Needs xsenze-apps.min.css and xsenze-apps.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/approval.html

The assistant asks before it does something that cannot be undone, such as sending messages or changing records: what it will do, to whom, and what it costs, with Approve and Deny. It is a form, so without the script the choice posts to your server.

```html
<form class="xz-approval" data-xz-approval action="#approval" method="post" aria-labelledby="approval-title" id="approval-demo" data-xz-approved-text="Sending 6 reminders…">
  <div class="xz-approval__head">
    <i data-xz-icon="shield-check"></i>
    <div><p class="xz-approval__title" id="approval-title">Send 6 fee reminders?</p><p class="xz-approval__text">The assistant wants to message parents on WhatsApp.</p></div>
  </div>
  <p class="xz-approval__preview" lang="hi">नमस्ते, कक्षा 8 की नवंबर की फीस ₹9,000 अभी बाकी है। कृपया 5 दिसंबर तक भुगतान करें।</p>
  <dl class="xz-approval__facts">
    <dt>To</dt><dd>6 parents, Class 8</dd>
    <dt>Cost</dt><dd>6 message credits</dd>
    <dt>Can be undone</dt><dd>No</dd>
  </dl>
  <label class="xz-check xz-approval__remember"><input type="checkbox" name="remember"><span>Allow reminders like this for a week without asking</span></label>
  <div class="xz-approval__actions">
    <button class="xz-btn" type="submit" name="decision" value="deny" data-xz-deny>Don't send</button>
    <button class="xz-btn xz-btn--primary" type="submit" name="decision" value="approve">Send 6 reminders</button>
  </div>
</form>
```

```text
form.addEventListener('xz:approval', async (event) => {
  event.preventDefault();                        // handled here, not posted
  if (!event.detail.approved) return;            // the card already says "Not done"
  await sendReminders(event.detail.remember);
  form.xzApproval.set('approved', 'Sent at 10:42 am');
});
```

| Class or attribute | Use |
| --- | --- |
| `form.xz-approval[data-xz-approval]` | The card, with `aria-labelledby` pointing at its title. Set `action` and `method` so it posts without the script. |
| `__head` `__title` `__text` | An icon, the question and one line about it. |
| `__preview` `__facts` | What will be sent or changed, and a `dl` of facts: who, what it costs, whether it can be undone. |
| `__remember` | Optional: a checkbox to stop asking for a while. Its state comes with the event as `remember`. |
| `__actions` | Two submit buttons named `decision`. The one to refuse has `data-xz-deny` (or `value="deny"`). |
| `xz:approval` | Fires before the form posts, with `approved`, `remember` and the form's `data`. Call `preventDefault()` to handle it on the page: the buttons go and the result shows in their place, and focus moves to it. |
| `data-xz-approved-text` `data-xz-denied-text` | The result's words ("Approved" and "Not done" when not set). |
| `form.xzApproval.set(state, text)` | Change the result later: `'approved'` or `'denied'` with new words, or `null` to ask again. |
