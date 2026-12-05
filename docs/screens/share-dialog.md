# Share

App screens › Working together. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/share-dialog.html

Who can open a document and what they may do: add people by name with their faces, change or remove access, see who has not opened an invite, set who may use the link and copy it.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <section class="xz-card" style="max-width: 34rem; margin-inline: auto; box-shadow: 0 24px 48px -24px var(--xz-shadow-color)" aria-labelledby="sh-title">
    <div class="xz-card__body xz-stack xz-gap-5">
      <div class="xz-row xz-row--nowrap xz-row--between" style="align-items: start"><h1 id="sh-title" style="margin: 0; font-size: var(--xz-font-size-lg)">Share “Monsoon menu costing”</h1><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button></div>
      <form class="xz-row" style="gap: var(--xz-space-2); align-items: start" action="#" method="post" onsubmit="return false">
        <div style="flex: 1 1 14rem; min-width: 0" data-xz-combobox="people" data-empty="Nobody by that name. Type an email to invite them.">
          <select class="xz-select" multiple name="invite" aria-label="Add people">
            <option value="">Add people or email</option>
            <option value="gopal" data-meta="Head chef, Indiranagar">Gopal Krishnan</option>
            <option value="sneha" data-meta="Purchase">Sneha Reddy</option>
            <option value="wasim" data-meta="Kitchen, Koramangala">Wasim Akram Khan</option>
            <option value="lata" data-meta="Accounts">Lata Hegde</option>
          </select>
        </div>
        <select class="xz-select" aria-label="Access for new people" style="width: auto"><option>Can view</option><option selected>Can comment</option><option>Can edit</option></select>
        <button class="xz-btn xz-btn--primary" type="submit">Invite</button>
      </form>
      <div class="xz-stack xz-gap-1">
        <h2 class="xz-small xz-text-muted" style="margin: 0; font-weight: var(--xz-font-weight-semibold)">People with access</h2>
        <ul class="xz-stack" style="margin: 0; padding: 0; list-style: none; gap: 0">
          <li class="xz-row xz-row--between" style="padding-block: var(--xz-space-2)"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round xz-avatar--accent" aria-hidden="true">AM</span><span>Ananya Murthy (you)<br><small class="xz-text-muted">ananya@example.com</small></span></span><span class="xz-small xz-text-muted">Owner</span></li>
          <li class="xz-row xz-row--between" style="padding-block: var(--xz-space-2)"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round" aria-hidden="true">GK</span><span>Gopal Krishnan<br><small class="xz-text-muted">Head chef, Indiranagar</small></span></span><select class="xz-select xz-select--sm" aria-label="Access for Gopal Krishnan" style="width: auto"><option>Can view</option><option>Can comment</option><option selected>Can edit</option><option>Remove</option></select></li>
          <li class="xz-row xz-row--between" style="padding-block: var(--xz-space-2)"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round" aria-hidden="true">LH</span><span>Lata Hegde<br><small class="xz-text-muted">Accounts</small></span></span><select class="xz-select xz-select--sm" aria-label="Access for Lata Hegde" style="width: auto"><option selected>Can view</option><option>Can comment</option><option>Can edit</option><option>Remove</option></select></li>
          <li class="xz-row xz-row--between" style="padding-block: var(--xz-space-2)"><span class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--round" aria-hidden="true"><i data-xz-icon="mail" data-size="sm"></i></span><span>vendor@freshfarms.example<br><small class="xz-text-muted">Invited · not opened yet</small></span></span><button class="xz-btn xz-btn--link xz-btn--sm" type="button">Resend</button></li>
        </ul>
      </div>
      <div class="xz-stack xz-gap-2">
        <h2 class="xz-small xz-text-muted" style="margin: 0; font-weight: var(--xz-font-weight-semibold)">Anyone with the link</h2>
        <div class="xz-row xz-row--nowrap" style="gap: var(--xz-space-3)"><span class="xz-avatar xz-avatar--round" aria-hidden="true"><i data-xz-icon="building-2" data-size="sm"></i></span><select class="xz-select" aria-label="Who can open the link" style="flex: 1"><option>Only people added above</option><option selected>Anyone at the restaurant group</option><option>Anyone, no sign-in</option></select></div>
      </div>
      <div class="xz-row xz-row--between" style="padding-block-start: var(--xz-space-4); border-block-start: 1px solid var(--xz-border)">
        <button class="xz-btn" type="button" data-xz-copy="https://example.com/s/monsoon-costing"><i data-xz-icon="link" data-size="sm"></i>Copy link</button>
        <button class="xz-btn xz-btn--primary" type="button">Done</button>
      </div>
    </div>
  </section>
</div>
```

**Built from** [people picker](https://xsenze-ui.vercel.app/docs/forms/select.html), [avatars](https://xsenze-ui.vercel.app/docs/components/avatars.html), [copy button](https://xsenze-ui.vercel.app/docs/components/buttons.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/together.html). It needs the [work file](https://xsenze-ui.vercel.app/docs/components/mentions.html).
