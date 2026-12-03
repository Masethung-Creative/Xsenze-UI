// Icons page (docs/icons.html): every icon, found by name or by what it means ("money" finds the rupee and the
// wallet). The common ones are built into the main script; the rest come with the optional icons file
// (dist/xsenze-icons.js, loaded on this page). Pick one to copy its markup or its SVG, at the size chosen.
(() => {
  const box = document.querySelector('[data-doc-icons]');
  if (!box) return;
  const core = new Set(window.XZ_DOCS?.icons || []);
  const names = window.XsenzeIconNames || [...core];
  // Words people search with, beyond the icon's own name.
  const TAGS = {
    'arrow-left': 'back previous', 'arrow-right': 'next forward go', 'arrow-up': 'top rise', 'arrow-down': 'bottom fall scroll', 'arrow-up-right': 'open outside external diagonal', 'arrow-up-down': 'sort order swap',
    'chevron-down': 'open expand dropdown more', 'chevron-up': 'close collapse less', 'chevron-left': 'back previous', 'chevron-right': 'next forward', 'chevrons-up-down': 'sort select', 'chevrons-left': 'first start', 'chevrons-right': 'last end',
    check: 'tick done yes correct ok', x: 'close cancel remove delete no cross', plus: 'add new create more', minus: 'remove less subtract', search: 'find look magnifier', menu: 'hamburger navigation open', ellipsis: 'more options dots', 'ellipsis-vertical': 'more options dots kebab',
    eye: 'view show see visible', 'eye-off': 'hide hidden password', pencil: 'edit write change rename', 'trash-2': 'delete remove bin', copy: 'duplicate clipboard', download: 'save get export', upload: 'send attach import',
    'external-link': 'open new tab outside', link: 'url chain web', filter: 'funnel narrow', 'sliders-horizontal': 'settings adjust controls options', settings: 'gear preferences options cog', user: 'person profile account student', users: 'people group team class members', house: 'home start main',
    'layout-dashboard': 'dashboard overview admin', bell: 'notification alert reminder', mail: 'email letter message inbox', lock: 'secure private password closed', 'log-out': 'sign out exit leave', 'log-in': 'sign in enter login', calendar: 'date schedule day event timetable', clock: 'time hour schedule',
    info: 'about information help', 'circle-alert': 'error warning problem', 'triangle-alert': 'warning caution danger', 'circle-check': 'success done complete verified', 'circle-x': 'error failed cancel', 'circle-help': 'question help faq support', star: 'favourite rating save bookmark', heart: 'like love favourite',
    'file-text': 'document page report form', folder: 'directory files', image: 'picture photo', inbox: 'messages tray mail', 'book-open': 'read lesson course library study', 'graduation-cap': 'school education student degree college exam', briefcase: 'work job career business',
    'chart-column': 'bar chart graph report analytics', 'trending-up': 'growth increase rise profit', 'trending-down': 'decrease fall drop loss', 'indian-rupee': 'money rupee inr price fee payment currency', wallet: 'money payment purse balance', 'credit-card': 'card payment debit money', phone: 'call mobile contact telephone',
    'map-pin': 'location place address branch', globe: 'world web language international', sun: 'light theme day', moon: 'dark theme night', 'loader-circle': 'loading spinner wait busy', 'refresh-cw': 'reload sync update again', 'panel-left': 'sidebar layout', 'share-2': 'share send network',
    tag: 'label price category', 'building-2': 'office company school building organisation', 'shield-check': 'secure safe protected privacy', zap: 'fast quick power lightning', package: 'box parcel delivery product', terminal: 'command line console developer', code: 'developer programming html', palette: 'colour theme design paint',
    layers: 'stack levels design', 'layout-grid': 'grid apps tiles', type: 'text font typography', accessibility: 'a11y disability access', component: 'part block module', languages: 'translate language hindi', 'table-2': 'table spreadsheet grid data', 'square-check': 'checkbox task done',
    'toggle-left': 'switch toggle off on', 'message-square': 'chat comment message', paperclip: 'attach attachment file', save: 'disk store keep', printer: 'print paper', 'key-round': 'key password access api', 'badge-check': 'verified approved certified', receipt: 'bill invoice payment', 'clipboard-list': 'tasks checklist list',
    'file-warning': 'error file problem', 'server-crash': 'error down outage 500', compass: 'explore discover navigation', bold: 'text strong format', italic: 'text emphasis format', underline: 'text format', list: 'bullets items', 'list-ordered': 'numbers steps items', 'undo-2': 'back undo revert', 'redo-2': 'again redo forward',
    heading: 'title text format', 'cloud-upload': 'upload backup cloud', 'calendar-range': 'dates period range', play: 'start video audio run', pause: 'stop hold wait', 'volume-2': 'sound audio speaker', 'volume-x': 'mute silent sound off', maximize: 'full screen expand', minimize: 'exit full screen shrink',
    history: 'past recent time log', 'check-check': 'read seen done all', 'bell-dot': 'new notification unread', images: 'gallery photos pictures', crown: 'premium top best leader', smartphone: 'mobile phone app device', 'lock-open': 'unlocked open access', shuffle: 'random mix', command: 'shortcut keyboard ctrl',
    'list-filter': 'filter sort list', 'columns-3': 'columns layout table', 'chart-line': 'line chart graph trend', 'chart-pie': 'pie chart share percentage', monitor: 'desktop screen computer', tablet: 'ipad device', 'rotate-cw': 'rotate turn redo', quote: 'testimonial quotation saying',
    bot: 'ai assistant robot chat', send: 'submit message paper plane', 'thumbs-up': 'like good yes approve', 'thumbs-down': 'dislike bad no reject', flag: 'report mark review', timer: 'stopwatch countdown exam time', 'list-checks': 'tasks checklist todo done', 'folder-open': 'open directory files',
    file: 'document page blank', square: 'box shape stop', mic: 'microphone voice record speak', video: 'camera film record', radio: 'option choice', 'circle-dot': 'record selected option', contrast: 'theme light dark accessibility', sigma: 'sum maths total', ruler: 'measure size scale',
    'clipboard-paste': 'paste', keyboard: 'type keys input', 'rotate-ccw': 'undo reset back', award: 'prize certificate achievement medal',
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const grid = box.querySelector('[data-icons-grid]');
  const count = box.querySelector('[data-icons-count]');
  const q = box.querySelector('#ic-q');
  const detail = box.querySelector('[data-icons-detail]');
  let size = '';
  let chosen = '';
  const onlyCore = box.querySelector('#ic-core');
  const where = box.querySelector('[data-icons-where]');
  const words = (n, more = '') => `${n.replace(/-/g, ' ')} ${TAGS[n] || ''} ${more}`.toLowerCase();
  grid.innerHTML = names.map((n) => `<li data-words="${esc(words(n))}"${core.has(n) ? ' class="is-core"' : ''}><button type="button" data-icon="${n}" aria-pressed="false"><i data-xz-icon="${n}" data-size="lg"></i><span>${n}</span></button></li>`).join('');
  // The words each icon is known by, from the icon set's own list.
  fetch('../dist/icons/tags.json')
    .then((r) => (r.ok ? r.json() : {}))
    .then((tags) => {
      for (const li of grid.children) li.dataset.words = words(li.firstChild.dataset.icon, (tags[li.firstChild.dataset.icon] || []).join(' '));
      filter();
    })
    .catch(() => {});
  const markup = (n) => `<i data-xz-icon="${n}"${size ? ` data-size="${size}"` : ''}></i>`;
  const svg = (n) => (window.Xsenze?.icon ? window.Xsenze.icon(n, size ? { size } : {}) : markup(n));
  const filter = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    const mine = onlyCore.checked;
    let shown = 0;
    for (const li of grid.children) {
      li.hidden = (mine && !li.classList.contains('is-core')) || !words.every((w) => li.dataset.words.split(' ').some((x) => x.startsWith(w)));
      if (!li.hidden) shown += 1;
    }
    const total = mine ? core.size : names.length;
    count.textContent = words.length ? `${shown} of ${total} icons` : `${total} icons${mine ? ' in the main script' : `, ${core.size} of them in the main script`}`;
    try {
      const url = new URL(location.href);
      if (q.value) url.searchParams.set('q', q.value);
      else url.searchParams.delete('q');
      history.replaceState(null, '', url);
    } catch {}
  };
  const show = (n) => {
    chosen = n;
    for (const b of grid.querySelectorAll('[data-icon]')) b.setAttribute('aria-pressed', String(b.dataset.icon === n));
    detail.hidden = false;
    detail.querySelector('[data-icons-name]').textContent = markup(n);
    where.textContent = core.has(n) ? 'Built into the main script.' : `Needs xsenze-icons.min.js, or use dist/icons/${n}.svg.`;
    const big = detail.querySelector('[data-icons-big]');
    big.innerHTML = window.Xsenze?.icon ? window.Xsenze.icon(n, { size: 'xl' }) : '';
  };
  q.value = new URLSearchParams(location.search).get('q') || '';
  q.addEventListener('input', filter);
  onlyCore.addEventListener('change', filter);
  filter();
  box.addEventListener('change', (e) => {
    if (e.target.name !== 'ic-size') return;
    size = e.target.value;
    if (chosen) show(chosen);
  });
  const status = box.querySelector('[data-icons-status]');
  box.addEventListener('click', async (e) => {
    const pick = e.target.closest('[data-icon]');
    if (pick) return show(pick.dataset.icon);
    const btn = e.target.closest('[data-icons-copy]');
    if (!btn || !chosen) return;
    const text = btn.dataset.iconsCopy === 'svg' ? svg(chosen) : markup(chosen);
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = `${chosen} copied as ${btn.dataset.iconsCopy === 'svg' ? 'SVG' : 'markup'}.`;
      const label = btn.querySelector('span');
      const was = label.textContent;
      label.textContent = 'Copied';
      setTimeout(() => (label.textContent = was), 1400);
    } catch {
      status.textContent = 'Could not copy. Select the markup and copy it by hand.';
    }
  });
})();
