// Home page: numbers from the last build, pack sizes, screen families, and the live demos in the showcase.
document.addEventListener('DOMContentLoaded', () => {
  const { sizes, icons } = window.XZ_DOCS;
  const site = window.XZ_SITE || { pages: [] };
  const X = window.Xsenze;
  const $ = (id) => document.getElementById(id);
  const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));

  // ---- numbers from the last build ----
  for (const el of document.querySelectorAll('[data-hm-size]')) {
    const s = sizes[el.getAttribute('data-hm-size')];
    if (s) el.textContent = `${Math.round(s.gzip / 1024)} KB`;
  }
  for (const el of document.querySelectorAll('[data-hm-icons]')) el.textContent = icons.length;
  // Each pack: its stylesheet and script together, gzipped.
  for (const el of document.querySelectorAll('[data-hm-pack]')) {
    const total = el.getAttribute('data-hm-pack').split(' ').reduce((n, k) => n + (sizes[k]?.gzip || 0), 0);
    if (total) el.textContent = `${kb(total)} gzipped`;
  }
  for (const el of document.querySelectorAll('[data-lp-count]')) {
    const n = site[el.getAttribute('data-lp-count')];
    if (n) el.textContent = `${n} ${el.getAttribute('data-lp-unit')}`;
  }
  // Parts by area and family, as the Browse page counts them ("Start here" notes left out).
  const areas = (site.browse || Object.keys(site.parts || {})).filter((k) => site.parts?.[k]);
  const families = (k) => site.parts[k].families.filter(([, id]) => id !== 'family-start-here');
  const partCount = (k) => families(k).reduce((n, f) => n + f[2].length, 0);
  for (const el of document.querySelectorAll('[data-lp-area]')) {
    const k = el.getAttribute('data-lp-area');
    const n = k ? (site.parts?.[k] ? partCount(k) : 0) : areas.reduce((sum, a) => sum + partCount(a), 0);
    if (n) el.textContent = `${n} ${el.getAttribute('data-lp-unit')}`;
  }
  const famBox = document.querySelector('[data-lp-families]');
  if (famBox) {
    famBox.innerHTML = areas.map((k) => `<div class="lp-families__area"><a class="lp-families__name" href="browse.html?area=${k}">${esc(site.parts[k].label)}<span>${partCount(k)}</span></a><ul class="lp-families__list">${families(k).map(([label, id, parts]) => `<li><a class="xz-chip" href="browse.html?family=${encodeURIComponent(`${k}:${id}`)}">${esc(label)}<span class="lp-families__n">${parts.length}</span></a></li>`).join('')}</ul></div>`).join('');
  }

  for (const el of document.querySelectorAll('[data-hm-parts]')) el.textContent = areas.reduce((sum, a) => sum + partCount(a), 0);
  for (const el of document.querySelectorAll('[data-hm-area]')) if (site.parts?.[el.getAttribute('data-hm-area')]) el.textContent = partCount(el.getAttribute('data-hm-area'));

  // ---- screen families, as cards ----
  const ICONS = { 'family-sign-in': 'log-in', 'family-ai': 'bot', 'family-shell': 'panel-left', 'family-basics': 'house', 'family-data': 'chart-column', 'family-workflows': 'columns-3', 'family-projects': 'calendar-range', 'family-people': 'users', 'family-together': 'message-square', 'family-engineering': 'terminal', 'family-finance': 'wallet', 'family-marketing': 'mail', 'family-settings': 'settings', 'family-learning': 'graduation-cap', 'family-phone': 'smartphone', 'family-tools': 'ruler' };
  const screensBox = document.querySelector('[data-hm-screens]');
  if (screensBox && site.parts?.screens) {
    screensBox.innerHTML = families('screens')
      .map(([label, id, parts]) => `<li><a class="hm-screen" href="screens.html#${id}">${X.icon(ICONS[id] || 'monitor')}<strong>${esc(label)}</strong><span>${parts.length} ${parts.length === 1 ? 'screen' : 'screens'}</span></a></li>`)
      .join('');
  }

  // ---- file sizes ----
  const files = [
    ['xsenze.min.css', 'Every page', sizes.css],
    ['xsenze.min.js', 'Every page', sizes.js],
    ['xsenze-charts.min.js', 'Pages with charts', sizes.charts],
    ['xsenze-apps.min.css + .js', 'Chat, AI and app parts', sizes.appsCss && sizes.apps && { gzip: sizes.appsCss.gzip + sizes.apps.gzip }],
    ['xsenze-data.min.css + .js', 'Data grid, boards, Gantt and org charts', sizes.dataCss && sizes.data && { gzip: sizes.dataCss.gzip + sizes.data.gzip }],
    ['xsenze-work.min.css + .js', 'Tasks, time, people, imports and dashboards', sizes.workCss && sizes.work && { gzip: sizes.workCss.gzip + sizes.work.gzip }],
    ['xsenze-india.min.css + .js', 'Indian IDs, UPI and GST invoice', sizes.indiaCss && sizes.india && { gzip: sizes.indiaCss.gzip + sizes.india.gzip }],
    ['xsenze-tools.min.css + .js', 'Panels, colour, maths and print', sizes.toolsCss && sizes.tools && { gzip: sizes.toolsCss.gzip + sizes.tools.gzip }],
    ['xsenze-fx.min.css + .js', 'Effects', sizes.fxCss && sizes.fx && { gzip: sizes.fxCss.gzip + sizes.fx.gzip }],
  ].filter(([, , s]) => s);
  $('hm-sizes').innerHTML = files.map(([name, where, s]) => `<tr><td class="xz-table__primary">${name}</td><td>${where}</td><td class="xz-table__num">${kb(s.gzip)}</td></tr>`).join('');

  // ---- command palette demo: the chips open it with a search already typed ----
  const palette = $('hm-palette');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hm-palette]');
    if (b) X.command.open(palette, { query: b.getAttribute('data-hm-palette') });
  });
  palette.addEventListener('xz:command', (e) => {
    e.preventDefault();
    if (e.detail.action === 'theme') return X.theme.toggle();
    X.toast({ message: e.detail.action ? `Action: ${e.detail.item.label}` : `Opened ${e.detail.item.label}` });
  });

  // ---- showcase: the assistant answers with reasoning, tool steps and an answer ----
  const chat = $('hm-chat');
  const form = chat?.querySelector('form[data-xz-prompt]');
  const ANSWERS = [
    {
      test: /run out|stock|short|low/i,
      reason: ['Stock that will run out this week: ', 'compare what is on the shelf ', 'with what sold each day for the last four weeks.'],
      steps: [['stock', 'Read stock in the four stores', '0.3 s'], ['sales', 'Worked out daily sales, last 28 days', '0.6 s']],
      html: '<p>Three items will run out before Saturday at the current pace:</p><ul><li><strong>PVC pipe, 1 inch</strong>: 2 days left at Kothrud</li><li><strong>Wall putty, 20 kg</strong>: 3 days left at Baner</li><li><strong>LED bulbs, 9 W</strong>: 4 days left in all stores</li></ul><p>Shall I draft orders to the usual suppliers?</p>',
    },
    {
      test: /owe|due|pay|money|credit/i,
      reason: ['Money owed: ', 'invoices past their due date, ', 'grouped by customer.'],
      steps: [['inv', 'Searched unpaid invoices', '0.4 s'], ['rem', 'Checked reminders already sent', '0.2 s']],
      html: '<p>Four customers owe <strong>₹3,84,200</strong> past the due date. The largest is <strong>Deshpande Hardware</strong>, ₹1,92,000, 41 days late, with two reminders sent.</p><p>Shall I send a statement on WhatsApp?</p>',
    },
  ];
  form?.addEventListener('xz:send', async (e) => {
    e.preventDefault();
    const text = e.detail.text;
    chat.xzChat.add({ role: 'user', text });
    const a = ANSWERS.find((x) => x.test.test(text));
    const reply = chat.xzChat.stream({ avatar: X.icon('bot', { size: 'sm' }) });
    if (!a) {
      await wait(400);
      return reply.done('<p>This is a demo, so I only know two things: what will run out this week, and who still owes money. Try one of those.</p>');
    }
    for (const piece of a.reason) {
      reply.reason(piece);
      await wait(260);
    }
    for (const [id, title, meta] of a.steps) {
      reply.step({ id, title, state: 'running' });
      await wait(550);
      reply.step({ id, state: 'done', meta });
    }
    for (const w of a.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(/(\s+)/)) {
      reply.append(w);
      await wait(18);
    }
    reply.done(a.html);
  });

  // ---- showcase: the payment states ----
  const upi = $('hm-upi');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hm-upi]');
    if (!b || !upi?.xzUpi) return;
    const s = b.getAttribute('data-hm-upi');
    if (s === 'waiting') upi.xzUpi.update({});
    else upi.xzUpi.set(s, s === 'paid' ? 'Paid · ₹9,000 received at 10:42 am' : 'The bank declined it');
  });

  // ---- theme demo ----
  // Values come from the Create page's rules for the grey base, so the demo and the exported theme match.
  const KEYS = ['accent', 'accent-hover', 'accent-active', 'accent-strong', 'on-accent', 'accent-text', 'accent-soft', 'accent-border', 'focus'];
  const THEMES = {
    mono: { label: 'Mono', dot: '#171717', light: ['#171717', '#404040', '#525252', '#171717', '#fafafa', '#171717', '#f5f5f5', '#d4d4d4', '#171717'], dark: ['#fafafa', '#e5e5e5', '#d4d4d4', '#fafafa', '#171717', '#fafafa', 'rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.3)', '#d4d4d4'] },
    orange: { label: 'Orange', dot: '#ff6300', light: ['#ff6300', '#ff8a33', '#ffae6b', '#db5200', '#0a0a0a', '#a83e00', '#fff5eb', '#ffcfa3', '#db5200'], dark: ['#ff6300', '#ff8a33', '#ffae6b', '#ff6300', '#0a0a0a', '#ff8a33', 'rgba(255, 99, 0, 0.16)', 'rgba(255, 99, 0, 0.45)', '#ff8a33'] },
    coral: { label: 'Coral', dot: '#ff6f61', light: ['#ff6f61', '#ff8b7e', '#ffa99f', '#e5503f', '#0a0a0a', '#b83a2c', '#fff3f1', '#ffcbc4', '#e5503f'], dark: ['#ff6f61', '#ff8b7e', '#ffa99f', '#ff6f61', '#0a0a0a', '#ff8b7e', 'rgba(255, 111, 97, 0.16)', 'rgba(255, 111, 97, 0.45)', '#ff8b7e'] },
    blue: { label: 'Blue', dot: '#2563eb', light: ['#2563eb', '#1d4ed8', '#1e40af', '#2563eb', '#ffffff', '#2563eb', '#eff6ff', '#bfdbfe', '#2563eb'], dark: ['#3b82f6', '#60a5fa', '#93c5fd', '#3b82f6', '#0a0a0a', '#60a5fa', 'rgba(59, 130, 246, 0.16)', 'rgba(59, 130, 246, 0.45)', '#60a5fa'] },
    green: { label: 'Green', dot: '#22c55e', light: ['#22c55e', '#4ade80', '#86efac', '#16a34a', '#0a0a0a', '#15803d', '#f0fdf4', '#bbf7d0', '#16a34a'], dark: ['#22c55e', '#4ade80', '#86efac', '#22c55e', '#0a0a0a', '#4ade80', 'rgba(34, 197, 94, 0.16)', 'rgba(34, 197, 94, 0.45)', '#4ade80'] },
    violet: { label: 'Violet', dot: '#7c3aed', light: ['#7c3aed', '#6d28d9', '#5b21b6', '#7c3aed', '#ffffff', '#7c3aed', '#f5f3ff', '#ddd6fe', '#7c3aed'], dark: ['#8b5cf6', '#a78bfa', '#c4b5fd', '#8b5cf6', '#0a0a0a', '#a78bfa', 'rgba(139, 92, 246, 0.16)', 'rgba(139, 92, 246, 0.45)', '#a78bfa'] },
  };
  const RADII = { 0: ['0', '0'], 4: ['4px', '4px'], 12: ['12px', '12px'], pill: ['9999px', '16px'] };
  const stage = $('hm-theme');
  const state = { theme: 'orange', radius: '4', mode: 'light' };
  const colours = $('hm-theme-colours');
  colours.insertAdjacentHTML('beforeend', Object.entries(THEMES).map(([k, t]) => `<button class="lp-dot" type="button" data-theme-key="${k}" style="--dot:${t.dot}" aria-label="${t.label}" aria-pressed="false" data-xz-tooltip="${t.label}"></button>`).join(''));
  X.init(colours);
  const paint = () => {
    stage.dataset.theme = state.mode;
    THEMES[state.theme][state.mode].forEach((v, i) => stage.style.setProperty(`--xz-${KEYS[i]}`, v));
    const [control, surface] = RADII[state.radius];
    stage.style.setProperty('--xz-radius-control', control);
    stage.style.setProperty('--xz-radius-surface', surface);
    colours.querySelectorAll('.lp-dot').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeKey === state.theme)));
    $('hm-theme-radius').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.radius === state.radius)));
    const dark = state.mode === 'dark';
    $('hm-theme-mode').innerHTML = `${X.icon(dark ? 'sun' : 'moon', { size: 'sm' })}${dark ? 'Light' : 'Dark'}`;
    $('hm-theme-link').href = `create.html#preset=grey.${state.theme}.jakarta.grotesk.${state.radius}.regular&mode=${state.mode}`;
  };
  colours.addEventListener('click', (e) => {
    const b = e.target.closest('[data-theme-key]');
    if (b) {
      state.theme = b.dataset.themeKey;
      paint();
    }
  });
  $('hm-theme-radius').addEventListener('click', (e) => {
    const b = e.target.closest('[data-radius]');
    if (b) {
      state.radius = b.dataset.radius;
      paint();
    }
  });
  $('hm-theme-mode').addEventListener('click', () => {
    state.mode = state.mode === 'dark' ? 'light' : 'dark';
    paint();
  });
  paint();
});
