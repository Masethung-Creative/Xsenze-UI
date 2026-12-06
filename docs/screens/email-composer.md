# Email composer

App screens › Marketing. Page with live previews: https://xsenze-ui.vercel.app/docs/screens/email-composer.html

A travel company's mailer: subject and preview text, the message in a rich text editor, a preview as it looks on a desktop and on a phone, checks before sending, a test send and a schedule.

```html
<div class="xz-container" style="padding-block: var(--xz-space-8)">
  <form class="xz-stack xz-gap-5" action="#" method="post">
    <div class="xz-page-header" style="margin: 0">
      <div><h1 class="xz-page-header__title">New email</h1><p class="xz-page-header__text">Travel company · to "Booked a hill trip before" · 18,420 people</p></div>
      <div class="xz-page-header__actions"><button class="xz-btn" type="button"><i data-xz-icon="send" data-size="sm"></i>Send a test</button><button class="xz-btn xz-btn--primary" type="submit">Schedule</button></div>
    </div>
    <div class="xz-grid" style="align-items: start">
      <div class="xz-stack xz-gap-4 xz-col-12 xz-col-lg-7">
        <div class="xz-field"><label class="xz-label" for="ec-subject">Subject</label><input class="xz-input" id="ec-subject" name="subject" value="Snow in Gulmarg this weekend: 3 nights from ₹18,900" aria-describedby="ec-subject-hint"><p class="xz-help" id="ec-subject-hint">52 characters. Phones show about 40.</p></div>
        <div class="xz-field"><label class="xz-label" for="ec-preheader">Preview text</label><input class="xz-input" id="ec-preheader" name="preheader" value="Flights from Delhi and Mumbai, a heated cottage and a ski lesson."></div>
        <div class="xz-field"><span class="xz-label" id="ec-body-label">Message</span>
          <div class="xz-editor" data-xz-editor>
            <div class="xz-editor__toolbar" role="toolbar" aria-label="Formatting">
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="bold" aria-pressed="false" aria-label="Bold"><i data-xz-icon="bold" data-size="sm"></i></button>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="italic" aria-pressed="false" aria-label="Italic"><i data-xz-icon="italic" data-size="sm"></i></button>
              <span class="xz-editor__sep" role="separator"></span>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="h3" aria-pressed="false" aria-label="Heading"><i data-xz-icon="heading" data-size="sm"></i></button>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="insertUnorderedList" aria-pressed="false" aria-label="Bulleted list"><i data-xz-icon="list" data-size="sm"></i></button>
              <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-xz-cmd="link" aria-label="Add a link"><i data-xz-icon="link" data-size="sm"></i></button>
            </div>
            <div class="xz-editor__content" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="ec-body-label"></div>
            <textarea name="body" hidden>&lt;p&gt;Hello {first name},&lt;/p&gt;&lt;p&gt;Gulmarg had its first proper snow on Thursday. We have &lt;b&gt;24 cottages&lt;/b&gt; left for the next three weekends.&lt;/p&gt;&lt;ul&gt;&lt;li&gt;Return flights from Delhi or Mumbai&lt;/li&gt;&lt;li&gt;3 nights in a heated cottage, breakfast and dinner&lt;/li&gt;&lt;li&gt;A two-hour ski lesson&lt;/li&gt;&lt;/ul&gt;&lt;p&gt;From ₹18,900 a person, pay 25% now.&lt;/p&gt;</textarea>
          </div>
        </div>
        <fieldset class="xz-field" style="border: 0; margin: 0; padding: 0"><legend class="xz-label">Send</legend>
          <div class="xz-segmented"><label><input type="radio" name="when" value="now"><span>Now</span></label><label><input type="radio" name="when" value="later" checked><span>Later</span></label><label><input type="radio" name="when" value="best"><span>Best time for each person</span></label></div>
        </fieldset>
        <div class="xz-grid" style="gap: var(--xz-space-4)">
          <div class="xz-field xz-col-6"><label class="xz-label" for="ec-date">Date</label><input class="xz-input" id="ec-date" type="date" name="date" value="2026-12-10"></div>
          <div class="xz-field xz-col-6"><label class="xz-label" for="ec-time">Time</label><input class="xz-input" id="ec-time" type="time" name="time" value="19:30"></div>
        </div>
      </div>
      <section class="xz-col-12 xz-col-lg-5" aria-labelledby="ec-preview-title">
        <h2 class="xz-sr-only" id="ec-preview-title">Preview</h2>
        <div class="xz-tabs xz-tabs--boxed" data-xz-tabs>
          <div class="xz-tabs__list" aria-label="Preview on">
            <button class="xz-tabs__tab" aria-selected="true"><i data-xz-icon="monitor" data-size="sm"></i>Desktop</button>
            <button class="xz-tabs__tab"><i data-xz-icon="smartphone" data-size="sm"></i>Phone</button>
          </div>
          <div class="xz-tabs__panel">
            <div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
              <p class="xz-small xz-text-muted" style="margin: 0">From: Hill Trails &lt;trips@example.com&gt;</p>
              <p style="margin: 0"><strong>Snow in Gulmarg this weekend: 3 nights from ₹18,900</strong></p>
              <div style="height: 7rem; border-radius: var(--xz-radius-control); background: linear-gradient(135deg, var(--xz-info-soft), var(--xz-accent-soft))" role="img" aria-label="Picture of snow on pine trees"></div>
              <p style="margin: 0">Hello Priya,</p>
              <p style="margin: 0" class="xz-small">Gulmarg had its first proper snow on Thursday. We have <b>24 cottages</b> left for the next three weekends.</p>
              <a class="xz-btn xz-btn--primary" href="#ec-subject" style="align-self: flex-start">See the dates</a>
            </div></div>
          </div>
          <div class="xz-tabs__panel">
            <div class="xz-card" style="max-width: 20rem; margin-inline: auto; border-radius: var(--xz-radius-lg)"><div class="xz-card__body xz-stack xz-gap-2">
              <p class="xz-small" style="margin: 0"><strong>Hill Trails</strong> <span class="xz-text-muted">7:30 pm</span></p>
              <p class="xz-small" style="margin: 0"><strong>Snow in Gulmarg this weekend: 3 nig…</strong></p>
              <p class="xz-small xz-text-muted" style="margin: 0">Flights from Delhi and Mumbai, a heated cottage and…</p>
              <div style="height: 5rem; border-radius: var(--xz-radius-control); background: linear-gradient(135deg, var(--xz-info-soft), var(--xz-accent-soft))" role="img" aria-label="Picture of snow on pine trees"></div>
              <a class="xz-btn xz-btn--primary xz-btn--block" href="#ec-subject">See the dates</a>
            </div></div>
          </div>
        </div>
        <ul class="xz-stack xz-gap-2 xz-small" style="margin: var(--xz-space-4) 0 0; padding: 0; list-style: none">
          <li class="xz-row xz-gap-2"><span style="display: inline-flex; color: var(--xz-success-text)"><i data-xz-icon="circle-check" data-size="sm"></i></span><span class="xz-sr-only">Fine: </span>Every link works</li>
          <li class="xz-row xz-gap-2"><span style="display: inline-flex; color: var(--xz-success-text)"><i data-xz-icon="circle-check" data-size="sm"></i></span><span class="xz-sr-only">Fine: </span>Unsubscribe link at the foot</li>
          <li class="xz-row xz-gap-2"><span style="display: inline-flex; color: var(--xz-warning-text)"><i data-xz-icon="circle-alert" data-size="sm"></i></span><span class="xz-sr-only">To check: </span>The subject is cut short on phones</li>
        </ul>
      </section>
    </div>
  </form>
</div>
```

**Built from** [rich text editor](https://xsenze-ui.vercel.app/docs/forms/editor.html), [tabs](https://xsenze-ui.vercel.app/docs/components/tabs.html), [segmented control](https://xsenze-ui.vercel.app/docs/forms/segmented.html).

From the [screen library](https://xsenze-ui.vercel.app/templates/screens/marketing.html). It needs the [apps file](https://xsenze-ui.vercel.app/docs/forms/editor.html).
