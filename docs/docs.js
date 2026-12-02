// Documentation site chrome: header, footer, table of contents and code panels.
// Runs before the kit script, so the code panels show the markup exactly as written.
(() => {
  const page = document.body.dataset.page;
  const base = document.body.dataset.base || '';
  // site.generated.js (written by the build) carries the version and the public addresses.
  const site = window.XZ_SITE || { urls: {} };
  const version = site.version || (window.XZ_DOCS && window.XZ_DOCS.version) || '';
  const urls = site.urls || {};
  // Snippets can say __XZ_VERSION__, __XZ_CDN__, __XZ_NPM__ or __XZ_REPO__; the current values go in before the code is shown.
  const vars = { __XZ_VERSION__: version, __XZ_CDN__: urls.cdn || '', __XZ_NPM__: urls.npm || '', __XZ_REPO__: urls.repo || '' };
  const fill = (s) => s.replace(/__XZ_(VERSION|CDN|NPM|REPO)__/g, (m) => vars[m] ?? m);
  for (const el of document.querySelectorAll('textarea.doc-snippet')) el.value = fill(el.value);
  for (const el of document.querySelectorAll('pre.doc-snippet, [data-doc-var]')) if (el.textContent.includes('__XZ_')) el.textContent = fill(el.textContent);
  for (const el of document.querySelectorAll('[data-doc-copy]')) el.setAttribute('data-doc-copy', fill(el.getAttribute('data-doc-copy')));
  // Links and kit copy buttons can use the placeholders too.
  for (const el of document.querySelectorAll('a[href*="__XZ_"], [data-xz-copy*="__XZ_"]')) for (const name of ['href', 'data-xz-copy']) if (el.hasAttribute(name)) el.setAttribute(name, fill(el.getAttribute(name)));
  // File sizes from the last build, in the tables that list the kit's files.
  const sizes = window.XZ_DOCS?.sizes || {};
  for (const td of document.querySelectorAll('[data-doc-size]')) {
    const s = sizes[td.dataset.docSize];
    if (s) td.textContent = (s.gzip / 1024).toFixed(1) + ' KB';
  }
  // The docs share a side menu in two groups: the guides, and the areas whose parts the Browse page shows.
  const guides = [
    ['get-started', 'Get started', 'getting-started.html'],
    ['theming', 'Theming', 'theming.html'],
    ['themes', 'Themes', 'themes.html'],
    ['icons', 'Icons', 'icons.html'],
    ['patterns', 'Guidelines', 'patterns.html'],
    ['parts', 'A to Z', 'parts.html'],
    ['use-cases', 'Use cases', 'use-cases.html'],
    ['ai', 'For AI tools', 'ai.html'],
    ['builder', 'Page builder', 'builder.html'],
    ['backgrounds', 'Background builder', 'backgrounds.html'],
    ['saved', 'Saved', 'saved.html'],
    ['changelog', 'Changelog', 'changelog.html'],
    ['roadmap', 'Roadmap', 'roadmap.html'],
    ['license', 'Licence', 'license.html'],
  ];
  // Saved parts, kept in this browser (a star on each part's page; listed on saved.html).
  const readSaved = () => {
    try {
      const list = JSON.parse(localStorage.getItem('xz-saved') || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  };
  const writeSaved = (list) => {
    try {
      localStorage.setItem('xz-saved', JSON.stringify(list));
    } catch {}
  };
  // Parts that moved to another page keep their old address: #id (or #id--sub) on the old page opens the new one.
  const moved = {"effects":{"prompt-link":"components","live-dot":"components","preloader":"components","odometer":"components","index-list":"components","index-menu":"components","voice-note":"components"},"tools":{"loaders":"components","readouts":"components","rail":"components","menu-bar":"components","before-after":"components","dual-list":"forms"},"components":{"inputs":"forms","select":"forms","search":"forms","validation":"forms","choices":"forms","segmented":"forms"},"foundations":{"effects":"foundations#effects--gradients"}};
  // Pages split into one page per part (scripts/docs/parts.mjs): their families and parts, for the side menu,
  // and the address of the part that holds an id. Their overview has no sections, so #id there opens the part.
  const splits = site.parts || {};
  const split = splits[page] && !document.body.hasAttribute('data-doc-source') ? splits[page] : null;
  const part = split ? document.body.dataset.part || '' : '';
  const partUrl = (key, id) => {
    const s = splits[key];
    if (!s) return '';
    const at = s.alias[id] || id.split('--')[0];
    if (!s.families.some((f) => f[2].some(([p]) => p === at))) return '';
    return `${base}${s.folder}/${at}.html${id === at ? '' : `#${id}`}`;
  };
  const goMoved = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || document.getElementById(id) || part) return;
    if (split && partUrl(page, id)) return location.replace(partUrl(page, id));
    const to = (moved[page] || {})[id.split('--')[0]];
    if (!to) return;
    const [key, hash = id] = to.split('#');
    location.replace(partUrl(key, hash) || `${base}${key}.html#${hash}`);
  };
  goMoved();
  addEventListener('hashchange', goMoved);
  // The areas, in the Browse page's order, and their parts without the "Start here" notes.
  const areas = (site.browse || Object.keys(splits)).filter((k) => splits[k]);
  const families = (k) => splits[k].families.filter(([, id]) => id !== 'family-start-here');
  const partCount = (k) => families(k).reduce((n, f) => n + f[2].length, 0);
  const totalParts = areas.reduce((n, k) => n + partCount(k), 0);
  const freshParts = areas.reduce((n, k) => n + families(k).reduce((m, f) => m + f[2].filter((x) => x[2]).length, 0), 0);
  const inDocs = page === 'browse' || areas.includes(page) || guides.some(([key]) => key === page);
  const nav = [
    ['library', 'Library', 'browse.html'],
    ['get-started', 'Get started', 'getting-started.html'],
    ['blocks', 'Blocks', 'blocks.html'],
    ['templates', 'Templates', 'templates.html'],
    ['create', 'Create', 'create.html'],
  ];
  // This page's sections (h2) and their sub-headings (h3), for the side menu and the phone menu.
  // Sub-headings without an id get one from the section and their text.
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const sections = [...document.querySelectorAll('.doc-section[id]')].map((el) => ({
    el,
    id: el.id,
    // A family label just before a section starts a group, shown in the side menu too.
    family: el.previousElementSibling?.matches('.doc-family-label') ? el.previousElementSibling.textContent.trim() : '',
    title: (el.querySelector('h1, h2')?.textContent || el.id).trim(),
    subs: [...el.querySelectorAll(':scope > h3')].map((h) => {
      if (!h.id) {
        let id = `${el.id}--${slug(h.textContent)}`;
        for (let n = 2; document.getElementById(id); n++) id = `${el.id}--${slug(h.textContent)}-${n}`;
        h.id = id;
      }
      return { el: h, id: h.id, title: h.textContent.trim() };
    }),
  }));

  const current = (key) => key === page
    || (key === 'library' && (page === 'browse' || page === 'parts' || areas.includes(page)))
    || (key === 'get-started' && ['theming', 'patterns', 'changelog', 'ai', 'saved'].includes(page))
    || (key === 'library' && page === 'builder');
  const count = (n) => `<span class="doc-count">${n}</span>`;
  const browseHref = (q) => `${base}browse.html${q ? `?${q}` : ''}`;
  // Library: a mega menu with every area and its families, each opening the Browse page with that filter.
  const library = () => `<li><div class="xz-megamenu doc-library" data-xz-megamenu>
      <button class="xz-navbar__link${current('library') ? ' is-current' : ''}" type="button">Library <i data-xz-icon="chevron-down" data-size="sm"></i></button>
      <div class="xz-megamenu__panel"><div class="xz-megamenu__inner">
        ${areas.map((k) => `<div><p class="xz-megamenu__heading"><a class="doc-library__area" href="${browseHref(`area=${k}`)}">${splits[k].label}${count(partCount(k))}</a></p><ul class="doc-library__list">${families(k).map(([label, id, parts]) => `<li><a class="doc-library__link" href="${browseHref(`family=${encodeURIComponent(`${k}:${id}`)}`)}">${label}${count(parts.length)}</a></li>`).join('')}</ul></div>`).join('')}
        <div class="xz-megamenu__feature doc-library__feature">
          <p class="xz-h5">Every part in one place</p>
          <p class="xz-small xz-text-muted">${totalParts} parts with live previews, to search and filter${freshParts ? `, ${freshParts} of them new` : ''}.</p>
          <a class="xz-btn xz-btn--primary xz-btn--sm" href="${browseHref()}"><i data-xz-icon="layers" data-size="sm"></i>Browse all</a>
          <a class="xz-btn xz-btn--sm" href="${base}builder.html"><i data-xz-icon="layout-grid" data-size="sm"></i>Page builder</a>
          <p class="xz-megamenu__heading doc-library__guides">Guides</p>
          <ul class="doc-library__list">${guides.map(([, label, href]) => `<li><a class="doc-library__link" href="${base}${href}">${label}</a></li>`).join('')}</ul>
        </div>
      </div></div>
    </div></li>`;
  const link = ([key, label, href]) => key === 'library' && areas.length
    ? library()
    : `<li><a class="xz-navbar__link" href="${base}${href}"${current(key) ? ' aria-current="page"' : ''}>${label}</a></li>`;
  // In the phone menu the current page also lists its sections.
  // A split page lists its families on the overview, and the parts of the current family on a part's page.
  const partHref = (id) => `${base}${split.folder}/${id}.html`;
  const family = split && part ? split.families.find((f) => f[2].some(([p]) => p === part)) : null;
  const drawerItems = split
    ? family
      ? family[2].map(([id, title]) => [id === part ? `#${id}` : partHref(id), title, id === part])
      : split.families.map(([label, id]) => [`#${id}`, label])
    : sections.map((s) => [`#${s.id}`, s.title]);
  const drawerSections = () => drawerItems.length ? `<ul class="xz-sidebar__nav doc-drawer__sections">${drawerItems.map(([href, title, here]) => `<li><a class="xz-sidebar__link" href="${href}"${here ? ' aria-current="page"' : ''}>${title}</a></li>`).join('')}</ul>` : '';
  const sideLink = ([key, label, href]) => `<li><a class="xz-sidebar__link" href="${base}${href}"${key === page ? ' aria-current="page"' : ''}>${label}</a>${key === page ? drawerSections() : ''}</li>`;
  // Phone menu: the library and the guides under their own headings, then the other pages.
  const drawerGroup = (label, links) => `<li><div class="xz-sidebar__heading">${label}</div><ul class="xz-sidebar__nav">${links.map(sideLink).join('')}</ul></li>`;
  const drawerNav = drawerGroup('Library', [['browse', 'Browse all', 'browse.html'], ...areas.map((k) => [k, splits[k].label, `${k}.html`])])
    + drawerGroup('Guides', guides)
    + nav.filter(([key]) => key !== 'library' && key !== 'get-started').map(sideLink).join('');

  const header = document.querySelector('[data-doc-header]');
  // Pages with parts that move by themselves get the kit's motion button, so anyone can pause them.
  const moving = document.querySelector('[data-xz-rotator], .xz-marquee, .xz-dotfield, [data-xz-sequence]');
  const motionBtn = moving ? '<button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-motion-toggle aria-label="Pause animations" data-xz-tooltip="Pause animations" data-xz-tooltip-place="bottom"><i data-xz-icon="pause"></i></button>' : '';
  if (header) {
    header.className = 'xz-navbar';
    header.innerHTML = `
      <a class="xz-logo" href="${base}index.html">Xsenze UI Kit</a>
      <span class="xz-badge xz-hide-mobile">v${version}</span>
      <nav aria-label="Main"><ul class="xz-navbar__nav">${nav.map(link).join('')}</ul></nav>
      <span class="xz-navbar__spacer"></span>
      <div class="xz-navbar__actions">
        <button class="xz-btn doc-search-btn" type="button" data-doc-search aria-label="Search the docs" aria-keyshortcuts="Control+K Meta+K"><i data-xz-icon="search" data-size="sm"></i><span class="xz-hide-mobile">Search</span><kbd class="xz-kbd xz-hide-mobile" data-doc-search-key>Ctrl K</kbd></button>
        ${motionBtn}
        <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-theme-toggle aria-label="Switch between light and dark theme" data-xz-tooltip="Switch theme" data-xz-tooltip-place="bottom"><i data-xz-icon="sun"></i></button>
        <button class="xz-btn xz-btn--ghost xz-btn--icon xz-hide-desktop" type="button" data-xz-open="#doc-nav" aria-label="Open menu"><i data-xz-icon="menu"></i></button>
      </div>`;
    document.body.insertAdjacentHTML(
      'beforeend',
      `<dialog class="xz-drawer xz-drawer--left xz-drawer--nav" id="doc-nav" aria-label="Menu">
        <div class="xz-sidebar">
          <div class="xz-sidebar__header xz-row xz-row--between"><span class="xz-logo">Xsenze</span>
          <button class="xz-btn xz-btn--ghost xz-btn--icon" type="button" data-xz-close aria-label="Close menu"><i data-xz-icon="x"></i></button></div>
          <ul class="xz-sidebar__nav xz-sidebar__section">${drawerNav}</ul>
        </div>
      </dialog>`,
    );
    // A section link in the phone menu closes the menu, so the page shows where it went.
    const drawer = document.getElementById('doc-nav');
    drawer.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) drawer.close(); });
  }

  const footer = document.querySelector('[data-doc-footer]');
  if (footer) {
    footer.className = 'xz-footer xz-footer--simple';
    footer.innerHTML = `<div class="xz-footer__bottom"><span>Xsenze UI Kit v${version}. <a class="xz-link xz-link--quiet" href="${base}license.html">MIT licence</a> · <a class="xz-link xz-link--quiet" href="${base}roadmap.html">Roadmap</a> · <a class="xz-link xz-link--quiet" href="${base}changelog.html">Changelog</a></span><span>Built in India. Formats: ₹, lakh and crore, DD/MM/YYYY.</span></div>`;
  }

  // ---- examples: keep the written markup as a code panel ----
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const dedent = (s) => {
    const lines = s.replace(/^\s*\n|\s+$/g, '').split('\n');
    const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length));
    return lines.map((l) => l.slice(indent)).join('\n');
  };
  const highlight = (html) =>
    // One pass, so the spans added for one kind of token are never matched as another.
    escape(html).replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([\w-]+)|([\w:-]+)=("[^"]*")/g, (m, comment, lt, tag, attr, value) =>
      comment ? `<span class="c">${comment}</span>` : tag ? `${lt}<span class="t">${tag}</span>` : `<span class="a">${attr}</span>=<span class="s">${value}</span>`,
    );

  // The block's setSource(text) shows new code, for previews whose settings change it.
  function codeBlock(source, { plain } = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'doc-code';
    const pre = document.createElement('pre');
    const code = document.createElement('code');
    code.innerHTML = plain ? escape(source) : highlight(source);
    pre.tabIndex = 0;
    pre.append(code);
    const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'doc-code__copy', textContent: 'Copy' });
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Press Ctrl+C';
        getSelection().selectAllChildren(code);
      }
      setTimeout(() => (btn.textContent = 'Copy'), 1600);
    });
    wrap.append(pre, btn);
    wrap.setSource = (text) => {
      source = text;
      code.innerHTML = plain ? escape(source) : highlight(source);
    };
    return wrap;
  }

  // Every preview has its own light and dark switch. Wide parts, whose layout changes with the screen,
  // also get desktop, tablet and phone: tablet and phone draw the example in a frame of that width,
  // so the kit's own small-screen layouts show. data-widths="on" or "off" overrides the guess.
  const WIDE = '.xz-table-wrap, .xz-table, .xz-panel, .xz-split, .xz-duallist, .xz-calendar-view, .xz-chat, .xz-quiz, .xz-tabs, .xz-wizard, .xz-navbar, .xz-sidebar, .xz-hero, .xz-band, .xz-feature, .xz-footer, .xz-codeblock, .xz-readings, .xz-shades, .xz-colorpicker, .xz-contrast, .xz-beforeafter, .xz-pagestrip, .xz-carousel, .xz-player, .xz-editor, .xz-dropzone, .xz-chart, .xz-menubar, .xz-stage, .xz-card, .xz-pricing, .xz-profile, .xz-notifications, .xz-bottom-nav, .xz-megamenu, .xz-flow, .xz-ledger, .xz-compare, .xz-window, .xz-tiles, .xz-facts, .xz-grid, .xz-auth, .xz-gallery, .xz-crt, .xz-fineprint, .xz-dotimage, .xz-ripple';
  const WIDTHS = { desktop: ['Desktop', 'monitor', 0], tablet: ['Tablet', 'tablet', 768], phone: ['Phone', 'smartphone', 390] };
  const kitFiles = {
    css: ['xsenze.css', 'xsenze-tools.css', 'xsenze-fx.css'].map((f) => `${base}../dist/${f}`),
    js: ['xsenze.js', 'xsenze-charts.js', 'xsenze-apps.js', 'xsenze-tools.js', 'xsenze-fx.js'].map((f) => `${base}../dist/${f}`),
  };
  const pageTheme = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const frameDoc = (html, theme, layout) => `<!doctype html><html lang="en" data-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="${location.href.split('#')[0]}">${kitFiles.css.map((h) => `<link rel="stylesheet" href="${h}">`).join('')}${kitFiles.js.map((s) => `<script src="${s}" defer><\/script>`).join('')}<style>body { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px; margin: 0; padding: 24px 16px; background: var(--xz-surface); color: var(--xz-text); } body.stack { flex-direction: column; } body.stack > * { width: 100%; } body.block { display: block; } body.block > * { margin-inline: auto; }</style></head><body class="${layout}">${html}<script>document.addEventListener('click', (e) => { if (e.target.closest('a[href]')) e.preventDefault(); }); new ResizeObserver(() => parent.postMessage({ xzExampleHeight: Math.ceil(document.documentElement.getBoundingClientRect().height) }, '*')).observe(document.documentElement);<\/script></body></html>`;
  const radioSet = (name, label, items, checked) =>
    `<div class="xz-segmented doc-example__set" role="radiogroup" aria-label="${label}">${items.map(([value, text, icon]) => `<label data-xz-tooltip="${text}"><input type="radio" name="${name}" value="${value}"${value === checked ? ' checked' : ''} aria-label="${text}"><span><i data-xz-icon="${icon}" data-size="sm"></i></span></label>`).join('')}</div>`;
  const frames = [];
  let exampleId = 0;
  for (const ex of document.querySelectorAll('.doc-example')) {
    const id = `doc-ex-${++exampleId}`;
    let source = dedent(ex.innerHTML);
    const preview = document.createElement('div');
    preview.className = 'doc-example__preview';
    preview.append(...ex.childNodes);
    ex.append(preview);
    const wide = ex.dataset.widths === 'on' || (ex.dataset.widths !== 'off' && Boolean(preview.querySelector(WIDE)));
    ex.dataset.kind = wide ? 'wide' : preview.querySelector('.xz-field, .xz-input, .xz-select, .xz-textarea, .xz-colorfield, .xz-input-group') ? 'field' : 'small';
    const foot = Object.assign(document.createElement('div'), { className: 'doc-example__foot' });
    const bar = Object.assign(document.createElement('div'), { className: 'doc-example__bar' });
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Preview settings');
    bar.innerHTML =
      (wide ? radioSet(`${id}-width`, 'Screen width', Object.entries(WIDTHS).map(([k, [t, i]]) => [k, t, i]), 'desktop') : '') +
      radioSet(`${id}-theme`, 'Theme of this preview', [['light', 'Light', 'sun'], ['dark', 'Dark', 'moon']], pageTheme());
    foot.append(bar);
    let codeWrap = null;
    if (ex.dataset.code !== 'off') {
      const details = document.createElement('details');
      details.className = 'doc-example__code';
      codeWrap = codeBlock(source);
      details.append(document.createElement('summary'), codeWrap);
      if (ex.dataset.code === 'open') details.open = true;
      foot.append(details);
    } else foot.classList.add('doc-example__foot--bare');
    ex.append(foot);

    let frameBox = null;
    let frame = null;
    let width = 'desktop';
    const theme = () => preview.getAttribute('data-theme') || pageTheme();
    const fitFrame = (height) => {
      if (!frameBox) return;
      const w = WIDTHS[width][2];
      const room = frameBox.clientWidth - 32;
      const scale = Math.min(1, room / w);
      if (height) frame.dataset.height = height;
      const h = Number(frame.dataset.height || 400);
      frame.style.width = `${w}px`;
      frame.style.height = `${h}px`;
      frame.style.transform = scale < 1 ? `scale(${scale})` : '';
      frame.parentElement.style.width = `${Math.round(w * scale)}px`;
      frame.parentElement.style.height = `${Math.round(h * scale)}px`;
    };
    ex.addEventListener('change', (e) => {
      const t = e.target;
      if (t.name === `${id}-theme`) {
        preview.setAttribute('data-theme', t.value);
        frameBox?.setAttribute('data-theme', t.value);
        try {
          if (frame) frame.contentDocument.documentElement.dataset.theme = t.value;
        } catch {}
      } else if (t.name === `${id}-width`) {
        width = t.value;
        ex.dataset.width = width;
        if (width === 'desktop') {
          preview.hidden = false;
          if (frameBox) frameBox.hidden = true;
          return;
        }
        if (!frameBox) {
          frameBox = Object.assign(document.createElement('div'), { className: 'doc-example__frame' });
          frameBox.innerHTML = `<div class="doc-example__screen"><iframe title="Preview at a smaller screen width" loading="lazy"></iframe></div>`;
          if (preview.hasAttribute('data-theme')) frameBox.setAttribute('data-theme', preview.getAttribute('data-theme'));
          preview.after(frameBox);
          frame = frameBox.querySelector('iframe');
          frame.srcdoc = frameDoc(source, theme(), ex.dataset.layout || 'row');
          // The kit in the frame restores the saved site theme on load, so the preview's choice goes on after it.
          frame.addEventListener('load', () => {
            try {
              frame.contentDocument.documentElement.dataset.theme = theme();
            } catch {}
          });
          frames.push({ frame, fit: fitFrame });
        }
        preview.hidden = true;
        frameBox.hidden = false;
        fitFrame();
      }
    });
    // Without a choice of its own, a preview follows the page's theme switch.
    new MutationObserver(() => {
      if (preview.hasAttribute('data-theme')) return;
      const radio = bar.querySelector(`input[name="${id}-theme"][value="${pageTheme()}"]`);
      if (radio) radio.checked = true;
      try {
        if (frame) frame.contentDocument.documentElement.dataset.theme = pageTheme();
      } catch {}
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (ex.dataset.docCustom) customize(ex, id, preview, {
      written: source,
      set(text) {
        source = text;
        codeWrap?.setSource(text);
        if (frame) frame.srcdoc = frameDoc(text, theme(), ex.dataset.layout || 'row');
      },
    });
  }
  addEventListener('message', (e) => {
    const f = frames.find((x) => x.frame.contentWindow === e.source);
    if (f && typeof e.data?.xzExampleHeight === 'number') f.fit(Math.max(80, e.data.xzExampleHeight));
  });
  addEventListener('resize', () => frames.forEach((f) => f.fit()));
  // Motion demos: a box marked data-motion="class" plays that entrance again when selected.
  document.addEventListener('click', (e) => {
    const box = e.target.closest('[data-motion]');
    if (!box) return;
    box.classList.remove(box.dataset.motion);
    void box.offsetWidth; // restart the animation
    box.classList.add(box.dataset.motion);
  });

  // <pre class="doc-snippet"> or <textarea class="doc-snippet" data-lang="html"> -> code block with a copy button
  for (const pre of document.querySelectorAll('.doc-snippet')) {
    // Write HTML samples in a <textarea hidden> so the browser does not parse them.
    pre.replaceWith(codeBlock(dedent(pre.value ?? pre.textContent), { plain: pre.dataset.lang !== 'html' }));
  }
  // Overview tiles: a code button shows the tile's example as written, in one shared dialog.
  const peeks = document.querySelectorAll('textarea.doc-tile__code');
  if (peeks.length) {
    const dialog = document.createElement('dialog');
    dialog.className = 'xz-modal xz-modal--lg doc-peek';
    dialog.setAttribute('aria-labelledby', 'doc-peek-title');
    dialog.innerHTML = `<div class="xz-modal__header"><h2 class="xz-modal__title" id="doc-peek-title"></h2><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm xz-modal__close" type="button" data-xz-close aria-label="Close"><i data-xz-icon="x" data-size="sm"></i></button></div><div class="xz-modal__body"></div><div class="xz-modal__footer"><button class="xz-btn" type="button" data-xz-close>Close</button><a class="xz-btn xz-btn--primary" href="#">Open the page</a></div>`;
    document.body.append(dialog);
    for (const ta of peeks) {
      const tile = ta.closest('.doc-tile');
      const link = tile.querySelector('.doc-tile__link');
      const name = tile.querySelector('.doc-tile__name').textContent;
      const source = fill(dedent(ta.value));
      const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'xz-btn xz-btn--sm xz-btn--icon doc-tile__peek' });
      btn.setAttribute('aria-label', `Show the code for ${name}`);
      btn.setAttribute('data-xz-tooltip', 'Show code');
      btn.innerHTML = '<i data-xz-icon="code" data-size="sm"></i>';
      btn.addEventListener('click', () => {
        dialog.querySelector('.xz-modal__title').textContent = name;
        dialog.querySelector('.xz-modal__body').replaceChildren(codeBlock(source));
        dialog.querySelector('.xz-modal__footer a').href = link.href;
        dialog.showModal();
      });
      ta.replaceWith(btn);
    }
  }
  for (const btn of document.querySelectorAll('[data-doc-copy]')) {
    btn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(btn.dataset.docCopy).catch(() => {});
      const old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => (btn.textContent = old), 1600);
    });
  }

  // ---- a part's page: its Markdown copy for AI tools, and the way back to the Browse results ----
  for (const btn of document.querySelectorAll('[data-doc-ai]')) {
    const label = btn.lastChild;
    const say = (text) => {
      label.textContent = text;
      clearTimeout(btn._t);
      btn._t = setTimeout(() => (label.textContent = 'Copy for AI'), 1800);
    };
    btn.addEventListener('click', async () => {
      const url = btn.getAttribute('data-doc-ai');
      const text = () => fetch(url).then((r) => {
        if (!r.ok) throw new Error(r.statusText);
        return r.text();
      });
      try {
        // A clipboard item can wait for the file, so the copy still counts as part of the click.
        if (window.ClipboardItem && navigator.clipboard?.write) await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text().then((t) => new Blob([t], { type: 'text/plain' })) })]);
        else await navigator.clipboard.writeText(await text());
        say('Copied');
      } catch {
        location.href = url;
      }
    });
  }
  // Save: a star beside a part's name keeps it in this browser.
  for (const btn of document.querySelectorAll('[data-doc-save]')) {
    const href = `${page}/${part}.html`;
    const title = (document.querySelector('.doc-section > h1')?.textContent || part).trim();
    const where = [...document.querySelectorAll('.doc-crumbs li')].slice(1, -1).map((li) => li.textContent.trim()).join(' · ');
    const label = btn.querySelector('span');
    const show = () => {
      const on = readSaved().some((x) => x.href === href);
      btn.setAttribute('aria-pressed', String(on));
      label.textContent = on ? 'Saved' : 'Save';
    };
    btn.addEventListener('click', () => {
      const list = readSaved();
      writeSaved(list.some((x) => x.href === href) ? list.filter((x) => x.href !== href) : [{ href, title, where }, ...list]);
      show();
    });
    show();
  }
  // The Saved page: every saved part as a card, with Remove.
  const savedBox = document.querySelector('[data-doc-saved]');
  if (savedBox) {
    const ul = savedBox.querySelector('.doc-saved__list');
    const out = savedBox.querySelector('[data-doc-saved-count]');
    const clear = savedBox.querySelector('[data-doc-saved-clear]');
    const none = savedBox.querySelector('.doc-saved__empty');
    const text = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const draw = () => {
      const list = readSaved().filter((x) => typeof x.href === 'string' && /^[\w-]+\/[\w-]+\.html$/.test(x.href));
      ul.innerHTML = list.map((x) => `<li class="doc-tile"><a class="doc-tile__link" href="${base}${x.href}"><span class="doc-tile__name">${text(x.title)}</span></a><p class="doc-tile__where">${text(x.where || '')}</p><p class="doc-tile__actions"><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-unsave="${text(x.href)}"><i data-xz-icon="x" data-size="sm"></i>Remove</button></p></li>`).join('');
      out.textContent = list.length ? `${list.length} saved` : 'Nothing saved yet';
      none.hidden = list.length > 0;
      clear.hidden = !list.length;
      window.Xsenze?.init?.(ul);
    };
    savedBox.addEventListener('click', (e) => {
      const un = e.target.closest('[data-unsave]');
      if (un) writeSaved(readSaved().filter((x) => x.href !== un.dataset.unsave));
      else if (e.target.closest('[data-doc-saved-clear]')) writeSaved([]);
      else return;
      draw();
    });
    // The kit may not have loaded yet; draw again once it has, for the icons.
    draw();
    addEventListener('load', draw);
  }

  // Opened from the Browse page (?from=browse): Previous and Next step through those results, and a link goes back to them.
  if (part && new URLSearchParams(location.search).get('from') === 'browse') {
    let saved = null;
    try {
      saved = JSON.parse(sessionStorage.getItem('xz-browse'));
    } catch {}
    const back = saved?.url || `${base}browse.html`;
    const crumb = document.querySelector('.doc-crumbs a[href$="browse.html"]');
    if (crumb) crumb.href = back;
    const pager = document.querySelector('.doc-pager');
    const list = Array.isArray(saved?.list) ? saved.list : [];
    const i = list.findIndex(([href]) => new URL(href, location.href).pathname === location.pathname);
    if (pager) {
      const step = (item, rel, word) => {
        if (!item) return '<span></span>';
        const [href, name, where] = item;
        const a = document.createElement('a');
        a.className = `doc-pager__link doc-pager__link--${rel}`;
        a.rel = rel;
        a.href = href;
        a.innerHTML = `<span class="doc-pager__word">${word}</span><span class="doc-pager__name"></span><span class="doc-pager__family"></span>`;
        a.querySelector('.doc-pager__name').textContent = name;
        a.querySelector('.doc-pager__family').textContent = where;
        return a.outerHTML;
      };
      if (i >= 0) pager.innerHTML = `${step(list[i - 1], 'prev', 'Previous')}${step(list[i + 1], 'next', 'Next')}`;
      else for (const a of pager.querySelectorAll('a')) a.href += '?from=browse';
      pager.classList.add('doc-pager--results');
      pager.insertAdjacentHTML('afterbegin', `<a class="doc-pager__back" href="${back.replace(/"/g, '&quot;')}"><i data-xz-icon="arrow-left" data-size="sm"></i>Back to results${i >= 0 ? `<span class="doc-pager__family">${i + 1} of ${list.length}</span>` : ''}</a>`);
    }
  }

  // ---- Customize: live settings beside a preview ----
  // data-doc-custom='[...]' on a .doc-example lists its settings. Each one changes the example's markup: the preview
  // draws again from the new markup (CSS variables change in place) and the code panel shows it, so what you copy is
  // what you see. A setting left at its starting value leaves the markup as written. A setting is
  //   { label, type: "text" | "range" | "select" | "switch" | "color", el: "selector in the example" (else its first element),
  //     and what it changes: text: true | attr: "name" | var: "--name" (with unit) | class (a select's options are classes;
  //     a switch's is one class) | remove: true (a switch that takes the element out),
  //     value (when the markup does not say), min, max, step, unit, options: [[value, label], ...] }
  function customize(ex, id, preview, { written, set }) {
    let list;
    try {
      list = JSON.parse(ex.dataset.docCustom);
    } catch {
      return;
    }
    if (!Array.isArray(list) || !list.length) return;
    const attrText = (v) => escape(String(v)).replace(/"/g, '&quot;');
    const probe = document.createElement('template');
    probe.innerHTML = written;
    const first = (c, root) => (c.el ? root.querySelector(c.el) : root.firstElementChild);
    const all = (c, root) => (c.el ? [...root.querySelectorAll(c.el)] : [root.firstElementChild].filter(Boolean));
    // Where each setting starts: what the markup says, else its value.
    const start = list.map((c) => {
      const el = first(c, probe.content);
      if (c.type === 'switch') return c.remove ? Boolean(el) : c.class ? Boolean(el?.classList.contains(c.class)) : c.attr ? Boolean(el?.hasAttribute(c.attr)) : Boolean(c.value);
      if (c.text) return el ? el.textContent.trim() : String(c.value ?? '');
      if (c.class) return (c.options.find(([o]) => o && o.split(' ').every((k) => el?.classList.contains(k))) || [''])[0];
      if (c.attr && el?.getAttribute(c.attr)) return el.getAttribute(c.attr);
      return String(c.value ?? '');
    });
    const apply = (el, c, v) => {
      if (c.type === 'switch') {
        if (c.remove) {
          if (!v) el.remove();
        } else if (c.class) el.classList.toggle(c.class, v);
        else if (c.attr) v ? el.setAttribute(c.attr, c.on ?? '') : el.removeAttribute(c.attr);
      } else if (c.text) el.textContent = v;
      else if (c.var) {
        // Written into the style attribute as text, so a colour stays as typed (#2a7de1, not rgb()).
        const style = (el.getAttribute('style') || '').split(';').map((x) => x.trim()).filter((x) => x && !x.toLowerCase().startsWith(`${c.var.toLowerCase()}:`));
        el.setAttribute('style', [...style, `${c.var}: ${v}${c.unit || ''}`].join('; ') + ';');
      }
      else if (c.class) {
        for (const [o] of c.options) if (o) el.classList.remove(...o.split(' '));
        if (v) el.classList.add(...v.split(' '));
      } else if (c.attr) v === '' ? el.removeAttribute(c.attr) : el.setAttribute(c.attr, v);
    };
    const field = (c, i) => {
      const cid = `${id}-set-${i}`;
      const v = start[i];
      const label = `<label class="xz-label" for="${cid}">${c.label}</label>`;
      if (c.type === 'switch') return `<label class="xz-toggle doc-custom__switch"><input type="checkbox" role="switch" id="${cid}"${v ? ' checked' : ''}><span>${c.label}</span></label>`;
      if (c.type === 'select') return `<div class="xz-field">${label}<select class="xz-select" id="${cid}">${c.options.map(([o, t]) => `<option value="${attrText(o)}"${o === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div>`;
      if (c.type === 'range') return `<div class="xz-field"><div class="doc-custom__row">${label}<output class="doc-custom__out" for="${cid}">${v}${c.unit || ''}</output></div><input class="doc-custom__range" type="range" id="${cid}" min="${c.min ?? 0}" max="${c.max ?? 100}" step="${c.step ?? 1}" value="${attrText(v)}"></div>`;
      if (c.type === 'color') return `<div class="xz-field doc-custom__colour">${label}<input type="color" id="${cid}" value="${attrText(v)}"></div>`;
      return `<div class="xz-field">${label}<input class="xz-input" type="text" id="${cid}" value="${attrText(v)}" autocomplete="off" spellcheck="false"></div>`;
    };
    const panel = document.createElement('div');
    panel.className = 'doc-custom';
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-labelledby', `${id}-custom`);
    panel.innerHTML = `<div class="doc-custom__head"><p class="doc-custom__title" id="${id}-custom"><i data-xz-icon="sliders-horizontal" data-size="sm"></i>Customize</p><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-doc-reset><i data-xz-icon="rotate-ccw" data-size="sm"></i>Reset</button></div><div class="doc-custom__fields">${list.map(field).join('')}</div>`;
    preview.after(panel);
    ex.classList.add('doc-example--custom');
    const inputs = list.map((c, i) => panel.querySelector(`#${id}-set-${i}`));
    const values = () => list.map((c, i) => (c.type === 'switch' ? inputs[i].checked : inputs[i].value));
    const markup = (now) => {
      const t = document.createElement('template');
      t.innerHTML = written;
      list.forEach((c, i) => {
        if (now[i] !== start[i]) for (const el of all(c, t.content)) apply(el, c, now[i]);
      });
      // Attributes written without a value stay that way (the browser writes them as name="").
      return t.innerHTML.replace(/\n[ \t]*(?=\n)/g, '').replace(/^\s*\n|\s+$/g, '').replace(/\s([a-z][\w-]*)=""/g, (m, name) => (bare.has(name) ? ` ${name}` : m));
    };
    const bare = new Set(list.filter((c) => c.type === 'switch' && c.attr && !c.on).map((c) => c.attr));
    for (const [tag] of written.matchAll(/<[a-z][^>]*>/g)) for (const [, name] of tag.replace(/"[^"]*"|'[^']*'/g, '""').matchAll(/\s([a-z][\w-]*)(?=[\s/>])/g)) bare.add(name);
    let timer = 0;
    const redraw = (text) => {
      preview.innerHTML = text;
      window.Xsenze?.init?.(preview);
    };
    const update = (changed) => {
      const now = values();
      list.forEach((c, i) => {
        const out = panel.querySelector(`output[for="${id}-set-${i}"]`);
        if (out) out.textContent = `${now[i]}${c.unit || ''}`;
      });
      const text = markup(now);
      set(text);
      // A style changes in place, unless the preview is about to draw again anyway.
      if (!timer && changed && changed.var && changed.type !== 'switch') {
        for (const el of all(changed, preview)) apply(el, changed, now[list.indexOf(changed)]);
        return;
      }
      clearTimeout(timer);
      timer = 0;
      if (changed === null) return redraw(text);
      timer = setTimeout(() => {
        timer = 0;
        redraw(text);
      }, 160);
    };
    panel.addEventListener('input', (e) => {
      const i = inputs.indexOf(e.target);
      if (i >= 0) update(list[i]);
    });
    panel.querySelector('[data-doc-reset]').addEventListener('click', () => {
      list.forEach((c, i) => {
        if (c.type === 'switch') inputs[i].checked = start[i];
        else inputs[i].value = start[i];
      });
      update(null);
    });
  }

  // ---- side menu: a tree ----
  // Two groups: the guides, each opening to its sections when it is the page you are on, and the areas, each with
  // its count and a button that opens it to its families and parts. The area you are in starts open, and so does
  // any area opened before in this visit. Only the section you are reading opens to its sub-headings.
  const toc = document.querySelector('[data-doc-toc]');
  if (toc && (inDocs || sections.length)) {
    const subList = (s) => s.subs.length ? `<ul class="doc-tree__list doc-tree__list--sub" hidden>${s.subs.map((h) => `<li class="doc-tree__item"><a class="doc-tree__link" href="#${h.id}">${h.title}</a></li>`).join('')}</ul>` : '';
    const sectionTree = sections.length
      ? `<ul class="doc-tree__list">${sections.map((s) => `${s.family ? `<li class="doc-tree__family">${s.family}</li>` : ''}<li class="doc-tree__item" data-id="${s.id}"><a class="doc-tree__link" href="#${s.id}">${s.title}</a>${subList(s)}</li>`).join('')}</ul>`
      : '';
    const newTag = '<span class="doc-tree__new">New</span>';
    // An area: every family with its count, and each part a page of its own; the part you are on opens to its sub-headings.
    const areaTree = (key, open) => {
      const s = splits[key];
      const here = key === page && split;
      return `<ul class="doc-tree__list" id="doc-tree-${key}"${open ? '' : ' hidden'}>${s.families.map(([label, , parts]) => `<li class="doc-tree__family">${label}${count(parts.length)}</li>${parts.map(([id, title, fresh]) => here && id === part && sections[0]
        ? `<li class="doc-tree__item" data-id="${id}"><a class="doc-tree__link" href="#${id}">${title}${fresh ? newTag : ''}</a>${subList(sections[0])}</li>`
        : `<li class="doc-tree__item"><a class="doc-tree__link" href="${base}${s.folder}/${id}.html">${title}${fresh ? newTag : ''}</a></li>`).join('')}`).join('')}</ul>`;
    };
    if (inDocs) {
      let opened = [];
      try {
        opened = JSON.parse(sessionStorage.getItem('xz-tree') || '[]');
      } catch {}
      const savedCount = readSaved().length;
      const guide = ([key, name, href]) => `<li><a class="doc-tree__group" href="${base}${href}"${key === page ? ' aria-current="page"' : ''}>${name}${key === 'saved' && savedCount ? count(savedCount) : ''}</a>${key === page ? sectionTree : ''}</li>`;
      const area = (key) => {
        // The long source page of an area lists its own sections instead.
        if (key === page && !split) return `<li><a class="doc-tree__group" href="${base}${key}.html" aria-current="page">${splits[key].label}${count(partCount(key))}</a>${sectionTree}</li>`;
        const open = key === page || opened.includes(key);
        return `<li class="doc-tree__area"><div class="doc-tree__head"><a class="doc-tree__group" href="${base}${key}.html"${key === page && !part ? ' aria-current="page"' : ''}>${splits[key].label}${count(partCount(key))}</a><button class="doc-tree__toggle" type="button" aria-expanded="${open}" aria-controls="doc-tree-${key}" aria-label="Parts in ${splits[key].label}"><i data-xz-icon="chevron-down" data-size="sm"></i></button></div>${areaTree(key, open)}</li>`;
      };
      toc.innerHTML = `<nav aria-label="Docs">
        <div class="doc-toc__title">Guides</div>
        <ul class="doc-tree">${guides.map(guide).join('')}</ul>
        <div class="doc-toc__title">Browse</div>
        <ul class="doc-tree"><li><a class="doc-tree__group" href="${base}browse.html"${page === 'browse' ? ' aria-current="page"' : ''}>All parts${count(totalParts)}${freshParts ? `<span class="doc-tree__new">${freshParts} new</span>` : ''}</a></li>${areas.map(area).join('')}</ul>
      </nav>`;
      toc.addEventListener('click', (e) => {
        const btn = e.target.closest('.doc-tree__toggle');
        if (!btn) return;
        const open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
        const key = btn.getAttribute('aria-controls').replace('doc-tree-', '');
        opened = open ? [...new Set([...opened, key])] : opened.filter((k) => k !== key);
        try {
          sessionStorage.setItem('xz-tree', JSON.stringify(opened));
        } catch {}
      });
      // The page you are on, in view in the menu.
      const here = toc.querySelector('.doc-tree__link[aria-current], .doc-tree__item[data-id] > .doc-tree__link, .doc-tree__group[aria-current]');
      if (here) requestAnimationFrame(() => {
        const box = toc.getBoundingClientRect();
        const r = here.getBoundingClientRect();
        if (r.bottom > box.bottom - 48) toc.scrollTop += r.top - box.top - box.height / 3;
      });
    } else toc.innerHTML = `<nav aria-label="On this page"><div class="doc-toc__title">On this page</div>${sectionTree}</nav>`;
  }

  if (toc && sections.length) {
    const items = new Map([...toc.querySelectorAll('[data-id]')].map((li) => [li.dataset.id, li]));
    const links = [...toc.querySelectorAll('.doc-tree__link')];
    // The reading line sits a quarter of the way down the screen; the last heading above it is the current one.
    const passed = (el) => el.getBoundingClientRect().top <= innerHeight * 0.25;
    const pick = (list) => {
      let hit = list[0];
      for (const x of list) {
        if (passed(x.el)) hit = x;
        else break;
      }
      return hit;
    };
    // The side menu scrolls on its own: keep the current item in view, unless the pointer is on the menu.
    const follow = (a) => {
      if (toc.matches(':hover')) return;
      const box = toc.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      if (r.top < box.top + 48 || r.bottom > box.bottom - 48) toc.scrollTop += r.top - box.top - box.height / 3;
    };
    let shown = '';
    const update = () => {
      if (!toc.offsetWidth) return; // hidden on narrow screens
      const atEnd = scrollY >= document.documentElement.scrollHeight - innerHeight - 2;
      const s = atEnd ? sections[sections.length - 1] : pick(sections);
      const sub = s.subs.length && passed(s.subs[0].el) ? pick(s.subs) : null;
      const key = `${s.id}|${sub ? sub.id : ''}`;
      if (key === shown) return;
      shown = key;
      for (const [id, li] of items) {
        const list = li.querySelector(':scope > ul');
        if (list) list.hidden = id !== s.id;
      }
      links.forEach((a) => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
      const main = items.get(s.id).firstElementChild;
      const deep = sub ? items.get(s.id).querySelector(`a[href="#${CSS.escape(sub.id)}"]`) : main;
      main.classList.add('is-active');
      deep.classList.add('is-active');
      deep.setAttribute('aria-current', 'location');
      follow(deep);
    };
    let queued = false;
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; update(); });
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    update();
  }

  // ---- search: Ctrl+K (⌘K on Apple devices) or the Search button ----
  // The index is a separate file, loaded the first time search opens (or when the pointer reaches the button).
  const apple = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || '');
  for (const k of document.querySelectorAll('[data-doc-search-key]')) k.textContent = apple ? '⌘K' : 'Ctrl K';
  let index = null;
  const loadIndex = () =>
    (index ||= new Promise((resolve, reject) => {
      if (window.XZ_SEARCH) return resolve(window.XZ_SEARCH);
      const s = Object.assign(document.createElement('script'), { src: `${base}search.generated.js?v=${encodeURIComponent(version)}` });
      s.onload = () => resolve(window.XZ_SEARCH || []);
      s.onerror = () => {
        index = null;
        reject(new Error('The search index did not load.'));
      };
      document.head.append(s);
    }));
  const openSearch = async () => {
    if (!window.Xsenze?.command) return;
    let items;
    try {
      items = await loadIndex();
    } catch {
      return;
    }
    window.Xsenze.command.open({ items: items.map((it) => ({ ...it, href: it.href ? base + it.href : '' })), placeholder: 'Search components, sections, tokens and icons', recent: 'docs' });
  };
  const searchBtn = document.querySelector('[data-doc-search]');
  searchBtn?.addEventListener('click', openSearch);
  searchBtn?.addEventListener('pointerenter', () => loadIndex().catch(() => {}), { once: true });
  document.addEventListener('keydown', (e) => {
    if (!e.key || e.key.toLowerCase() !== 'k' || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.isComposing) return;
    e.preventDefault();
    if (document.querySelector('dialog.xz-command-palette[open]')) return window.Xsenze?.command.close();
    openSearch();
  });

  // ---- a catalog of cards (the Templates page): chips that show one kind, and a sort ----
  for (const box of document.querySelectorAll('[data-doc-catalog]')) {
    const list = box.querySelector('.doc-tiles');
    const cards = [...list.children];
    const chips = [...box.querySelectorAll('button[data-kind]')];
    const sort = box.querySelector('[data-doc-sort]');
    const out = box.querySelector('[data-doc-count]');
    const unit = box.dataset.docUnit || 'templates';
    let kind = '';
    const show = () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.kind === kind)));
      const order = sort?.value === 'az' ? [...cards].sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, 'en')) : cards;
      list.append(...order);
      let n = 0;
      for (const c of cards) n += (c.hidden = Boolean(kind) && c.dataset.kind !== kind) ? 0 : 1;
      if (out) out.textContent = n === cards.length ? `${n} ${unit}` : `${n} of ${cards.length} ${unit}`;
    };
    box.addEventListener('click', (e) => {
      const chip = e.target.closest('button[data-kind]');
      if (!chip) return;
      kind = chip.dataset.kind;
      show();
    });
    sort?.addEventListener('change', show);
  }

  // For pages that build code panels later, such as the section templates read from a template file.
  window.XZ_DOC = { codeBlock, dedent, url: (key) => urls[key] || '' };
})();
