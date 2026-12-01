# API keys

App screens › Settings and admin. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/api-keys.html

Keys shown only by their last four characters with what each can do and when it was used, a Revoke button, and webhooks with a test button.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <div class="xz-stack xz-gap-6">
    <div class="xz-page-header">
      <div><h1 class="xz-page-header__title">API keys</h1><p class="xz-page-header__text">For your own website or apps to read student and fee records.</p></div><div class="xz-page-header__actions"><button class="xz-btn xz-btn--primary" type="button"><i data-xz-icon="plus" data-size="sm"></i>New key</button></div>
    </div>
    <div class="xz-alert xz-alert--info" role="status"><i data-xz-icon="info"></i><div class="xz-alert__body"><p class="xz-alert__text">A key is shown in full only once, when you make it. Keep it on your server, never in a web page.</p></div></div>
    <div class="xz-table-wrap"><table class="xz-table">
      <caption class="xz-sr-only">Keys</caption>
      <thead><tr><th scope="col">Name</th><th scope="col">Key</th><th scope="col">Can</th><th scope="col">Last used</th><th scope="col"><span class="xz-sr-only">Actions</span></th></tr></thead>
      <tbody>
        <tr><td class="xz-table__primary">School website</td><td><code class="xz-code">xz_live_····a91c</code></td><td><span class="xz-badge">Read</span></td><td>2 min ago</td><td><button class="xz-btn xz-btn--danger-outline xz-btn--sm" type="button">Revoke</button></td></tr>
        <tr><td class="xz-table__primary">Accounts export</td><td><code class="xz-code">xz_live_····7f02</code></td><td><span class="xz-badge">Read</span> <span class="xz-badge xz-badge--warning">Write</span></td><td>Yesterday</td><td><button class="xz-btn xz-btn--danger-outline xz-btn--sm" type="button">Revoke</button></td></tr>
      </tbody>
    </table></div>
    <h2 class="xz-h5" style="margin: 0">Webhooks</h2>
    <ul class="xz-list xz-list--boxed" aria-label="Webhooks">
      <li class="xz-list__item"><span class="xz-list__media"><i data-xz-icon="link"></i></span><div class="xz-list__body"><div class="xz-list__title"><code class="xz-code">https://school.example.com/hooks/fees</code></div><div class="xz-list__text">fee.paid, fee.refunded · <span class="xz-text-success">200 OK, 3 min ago</span></div></div><div class="xz-list__actions"><button class="xz-btn xz-btn--sm" type="button">Send a test</button></div></li>
    </ul>
  </div>
</div>
```

**Built from** [table](https://xsenze-ui.vercel.app/docs/components/table.html), [alert](https://xsenze-ui.vercel.app/docs/components/alerts.html), [list rows](https://xsenze-ui.vercel.app/docs/components/list-rows.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/admin.html). It needs the main files and the [charts file](https://xsenze-ui.vercel.app/docs/components/charts.html).
