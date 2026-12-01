# Profile form

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/profile-form.html

A person's own profile: photo, name, +91 mobile, message language and an email summary switch.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6" style="margin-inline: auto; max-width: 40rem">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">Your profile</h1></div>
    </div>
    <form class="xz-card" action="#" method="post" data-xz-validate>
      <div class="xz-card__body xz-stack xz-gap-4">
        <div class="xz-row xz-row--nowrap"><span class="xz-avatar xz-avatar--xl xz-avatar--round xz-avatar--accent" aria-hidden="true">MI</span><div class="xz-row"><button class="xz-btn xz-btn--sm" type="button"><i data-xz-icon="upload" data-size="sm"></i>Change photo</button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button">Remove</button></div></div>
        <div class="xz-grid"><div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="pf-name">Full name</label><input class="xz-input" id="pf-name" name="name" value="Meera Iyer" autocomplete="name" required></div><div class="xz-field xz-col-12 xz-col-md-6"><label class="xz-label" for="pf-mobile">Mobile</label><div class="xz-input-group"><span class="xz-input-group__addon">+91</span><input class="xz-input" id="pf-mobile" name="mobile" type="tel" inputmode="numeric" value="9820012345" autocomplete="tel-national"></div></div></div>
        <div class="xz-field"><label class="xz-label" for="pf-lang">Language for messages</label><select class="xz-select" id="pf-lang" name="language"><option>English</option><option selected>Marathi</option><option>Hindi</option></select></div>
        <label class="xz-toggle"><input type="checkbox" role="switch" name="digest" checked><span>Email me a summary every morning</span></label>
        <div class="xz-row xz-row--end"><button class="xz-btn" type="button">Cancel</button><button class="xz-btn xz-btn--primary" type="submit">Save</button></div>
      </div>
    </form>
  </div>
</div>
```

**Built from** [inputs](https://xsenze-ui.vercel.app/docs/forms/inputs.html), [switch](https://xsenze-ui.vercel.app/docs/forms/choices.html), [avatar](https://xsenze-ui.vercel.app/docs/components/avatars.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/admin.html). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
