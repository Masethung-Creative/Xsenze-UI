# Approval

App screens › AI and assistant. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/approval.html

The assistant asks before it acts: what it will send, to whom, the cost, whether it can be undone, and two clear buttons.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 34rem">
    <form class="xz-approval" data-xz-approval action="#" method="post" aria-labelledby="ap-title">
      <div class="xz-approval__head">
        <i data-xz-icon="shield-check"></i>
        <div><h1 class="xz-approval__title" id="ap-title">Send 6 fee reminders?</h1><p class="xz-approval__text">The assistant wants to message parents on WhatsApp.</p></div>
      </div>
      <p class="xz-approval__preview" lang="hi">नमस्ते, कक्षा 8 की नवंबर की फीस ₹9,000 अभी बाकी है। कृपया 5 दिसंबर तक इस लिंक से भुगतान करें।</p>
      <dl class="xz-approval__facts">
        <dt>To</dt><dd>6 parents, Class 8</dd>
        <dt>Cost</dt><dd>6 message credits</dd>
        <dt>Can be undone</dt><dd>No</dd>
      </dl>
      <label class="xz-check xz-approval__remember"><input type="checkbox" name="remember"><span>Allow reminders like this without asking for a week</span></label>
      <div class="xz-approval__actions"><button class="xz-btn" type="submit" name="decision" value="deny" data-xz-deny>Don't send</button><button class="xz-btn xz-btn--primary" type="submit" name="decision" value="approve">Send 6 reminders</button></div>
    </form>
  </div>
</div>
```

**Built from** [card](https://xsenze-ui.vercel.app/docs/components/cards.html), [checkbox](https://xsenze-ui.vercel.app/docs/forms/choices.html), [buttons](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/ai.html). It needs the main files.
