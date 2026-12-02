// Themes page (docs/themes.html): ready-made themes, each drawn live from the Create page's theme maths
// (window.XZ_THEME, from create.js), with Copy CSS, a download and a link that opens it on the Create page.
(() => {
  const box = document.querySelector('[data-doc-themes]');
  const T = window.XZ_THEME;
  if (!box || !T) return;
  // name, one line, preset (base.colour.heading.body.corners.icons), and the AI kit look it suits.
  const THEMES = [
    ['xsenze', 'Xsenze', 'Black and white with square-ish corners: the kit as it ships.', 'grey.mono.grotesk.grotesk.4.regular'],
    ['ember', 'Ember', 'The kit with an orange main colour, for a brand that wants warmth.', 'grey.orange.grotesk.grotesk.4.regular'],
    ['friendly-school', 'Friendly school', 'Warm greys, coral and soft corners, for a school talking to parents.', 'warm.coral.grotesk.system.12.regular', 'friendly-school'],
    ['calm-campus', 'Calm campus', 'Cool greys, blue and light icons, for a college or learning platform.', 'cool.blue.system.system.8.thin', 'calm-campus'],
    ['clinic', 'Clinic', 'Green on cool greys with rounded corners, for health and care.', 'cool.green.system.system.12.regular'],
    ['ledger', 'Ledger', 'Blue, square corners and figures in mono, for money and records.', 'grey.blue.mono.system.0.thin', 'ledger-clean'],
    ['night-launch', 'Night launch', 'Violet with pill buttons, made for dark launch pages.', 'cool.violet.grotesk.grotesk.pill.regular', 'night-launch'],
    ['terminal', 'Terminal', 'Green in mono with square corners and heavy icons, for developer tools.', 'grey.green.mono.mono.0.bold', 'dark-console'],
    ['paper-ink', 'Paper and ink', 'Warm greys in black and white with square corners, for print-like pages.', 'warm.mono.grotesk.system.0.thin', 'paper-and-ink'],
    ['bright-retail', 'Bright retail', 'Orange with pill buttons and bold icons, for a shop.', 'warm.orange.system.system.pill.bold', 'bright-retail'],
    ['studio', 'Studio', 'Violet with mono headings and thin icons, for a design studio.', 'grey.violet.mono.grotesk.4.thin', 'studio-paper'],
    ['coral-pop', 'Coral pop', 'Coral on cool greys with pills and bold icons, for an app launch.', 'cool.coral.grotesk.grotesk.pill.bold'],
  ];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const style = document.createElement('style');
  document.head.append(style);
  let mode = 'light';
  try {
    mode = localStorage.getItem('xz-themes-mode') === 'dark' ? 'dark' : 'light';
  } catch {}

  const sample = (id) => `<div class="xz-card"><div class="xz-card__body xz-stack xz-gap-3">
      <div class="xz-row xz-row--between"><strong class="xz-h5" style="margin: 0">Term 2 fee</strong><span class="xz-badge xz-badge--success">Paid</span></div>
      <p class="xz-small xz-text-muted" style="margin: 0">₹12,500 for Class 6. The receipt went to the parent's email. <a class="xz-link" href="#${id}">See receipt</a></p>
      <input class="xz-input xz-input--sm" type="text" placeholder="Parent's mobile" aria-label="Parent's mobile, ${esc(id)} theme" tabindex="-1">
      <div class="xz-row xz-gap-2" style="flex-wrap: wrap; align-items: center"><span class="xz-btn xz-btn--primary xz-btn--sm"><i data-xz-icon="send" data-size="sm"></i>Send reminder</span><span class="xz-btn xz-btn--sm">Later</span><span class="xz-badge xz-badge--accent">New</span></div>
    </div></div>`;

  const list = THEMES.map(([id, name, line, preset, look]) => {
    const state = T.fromPreset(preset);
    return { id, name, line, preset, look, state, fails: T.failures(state) };
  });
  box.innerHTML = list
    .map(
      (t) => `<li class="doc-theme" id="${t.id}">
    <div class="doc-theme__preview th-${t.id}" data-theme="${mode}" inert>${sample(t.id)}</div>
    <div class="doc-theme__info">
      <h2 class="doc-theme__name">${esc(t.name)}</h2>
      <p class="doc-theme__line">${esc(t.line)}</p>
      <p class="doc-theme__meta">${t.fails.length ? `<span class="xz-badge xz-badge--warning">${t.fails.length} below AA</span>` : '<span class="xz-badge xz-badge--success">AA in light and dark</span>'}${t.look ? ` <a class="xz-link xz-link--quiet" href="ai/${t.look}.md">AI kit look</a>` : ''}</p>
      <div class="doc-theme__actions">
        <button class="xz-btn xz-btn--primary xz-btn--sm" type="button" data-copy-theme="${t.id}"><i data-xz-icon="copy" data-size="sm"></i><span>Copy CSS</span></button>
        <button class="xz-btn xz-btn--sm" type="button" data-save-theme="${t.id}"><i data-xz-icon="download" data-size="sm"></i>Download</button>
        <a class="xz-btn xz-btn--ghost xz-btn--sm" href="create.html#preset=${t.preset}&amp;mode=${mode}" data-open-theme="${t.preset}">Open in Create</a>
      </div>
    </div>
  </li>`,
    )
    .join('');

  const draw = () => {
    style.textContent = list
      .map((t) => {
        const scope = `.th-${t.id}`;
        return `${T.block(scope, { ...T.shared(t.state), ...T.tokens(t.state, mode) }, `  color-scheme: ${mode};\n`)}\n${T.extras(t.state, `${scope} `).join('\n')}`;
      })
      .join('\n');
    for (const p of box.querySelectorAll('.doc-theme__preview')) p.dataset.theme = mode;
    for (const a of box.querySelectorAll('[data-open-theme]')) a.href = `create.html#preset=${a.dataset.openTheme}&mode=${mode}`;
    for (const r of document.querySelectorAll('[name="th-mode"]')) r.checked = r.value === mode;
  };
  draw();

  document.addEventListener('change', (e) => {
    if (e.target.name !== 'th-mode') return;
    mode = e.target.value;
    try {
      localStorage.setItem('xz-themes-mode', mode);
    } catch {}
    draw();
  });
  const status = document.querySelector('[data-themes-status]');
  box.addEventListener('click', async (e) => {
    const copy = e.target.closest('[data-copy-theme]');
    const save = e.target.closest('[data-save-theme]');
    const t = list.find((x) => x.id === (copy || save)?.dataset[copy ? 'copyTheme' : 'saveTheme']);
    if (!t) return;
    const text = T.css(t.state).replace('/* Xsenze UI Kit theme.', `/* Xsenze UI Kit theme: ${t.name}.`);
    if (copy) {
      const label = copy.querySelector('span');
      try {
        await navigator.clipboard.writeText(text);
        label.textContent = 'Copied';
        status.textContent = `${t.name} copied. Paste it into a stylesheet loaded after xsenze.css.`;
      } catch {
        label.textContent = 'Could not copy';
      }
      setTimeout(() => (label.textContent = 'Copy CSS'), 1600);
      return;
    }
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/css' })), download: `xsenze-theme-${t.id}.css` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    status.textContent = `xsenze-theme-${t.id}.css downloaded.`;
  });
})();
