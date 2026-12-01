# Approval

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/approval.html

The assistant asks before it acts: what it will send, to whom, the cost, whether it can be undone, and two clear buttons.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 32rem">
    <article class="xz-card xz-card--raised" role="region" aria-labelledby="ap-title">
      <div class="xz-card__body xz-stack xz-gap-4">
        <div class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round xz-avatar--accent" aria-hidden="true"><i data-xz-icon="shield-check" data-size="sm"></i></span><div><h1 class="xz-h4" id="ap-title" style="margin: 0">Send 6 fee reminders?</h1><p class="xz-small xz-text-muted" style="margin: 0">The assistant wants to message parents on WhatsApp.</p></div></div>
        <div class="xz-card xz-card--muted"><div class="xz-card__body xz-small">नमस्ते, Class 8 की नवंबर फीस ₹9,000 अभी बाकी है। कृपया 5 दिसंबर तक इस लिंक से भुगतान करें।</div></div>
        <dl class="xz-stack xz-gap-2 xz-small" style="margin: 0">
          <div class="xz-row xz-row--between"><dt class="xz-text-muted">To</dt><dd style="margin: 0">6 parents, Class 8</dd></div>
          <div class="xz-row xz-row--between"><dt class="xz-text-muted">Cost</dt><dd style="margin: 0">6 message credits</dd></div>
          <div class="xz-row xz-row--between"><dt class="xz-text-muted">Can be undone</dt><dd style="margin: 0">No</dd></div>
        </dl>
        <label class="xz-check"><input type="checkbox" name="remember"><span>Allow reminders like this without asking for a week</span></label>
        <div class="xz-row xz-row--end"><button class="xz-btn" type="button">Don't send</button><button class="xz-btn xz-btn--primary" type="button">Send 6 reminders</button></div>
      </div>
    </article>
  </div>
</div>
```

**Built from** [card](https://xsenze-ui.vercel.app/docs/components/cards.html), [checkbox](https://xsenze-ui.vercel.app/docs/forms/choices.html), [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
