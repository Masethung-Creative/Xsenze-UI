// Page builder (docs/builder.html): add website sections from the Sections area, put them in order, see the page
// live at any width in light or dark, then copy it or download it as one HTML file. The sections come straight from
// the template files (templates/**/*.html, between their <!-- section:NAME --> comments), so the page is always made
// of the same markup as the docs. With "Edit words" on, any heading, paragraph, link or button in the preview can be
// typed over; the new words go into the copied and downloaded page. The page you build is kept in this browser.
(() => {
  const box = document.querySelector('[data-doc-builder]');
  if (!box) return;
  const site = window.XZ_SITE || {};
  const urls = site.urls || {};
  const $ = (s) => box.querySelector(s);
  const library = $('[data-bd-library]');
  const list = $('[data-bd-list]');
  const frame = $('[data-bd-frame]');
  const screen = $('[data-bd-screen]');
  const empty = $('[data-bd-empty]');
  const note = $('[data-bd-note]');
  const status = $('[data-bd-status]');
  const copyBtn = $('[data-bd-copy]');
  const exportBtn = $('[data-bd-export]');
  const clearBtn = $('[data-bd-clear]');
  const editBox = $('[data-bd-edit]');
  const say = (t) => {
    status.textContent = '';
    setTimeout(() => (status.textContent = t), 30);
  };
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  // ---- the sections ----
  const items = [];
  const byKey = new Map();
  const area = site.parts?.sections;
  for (const [family, , parts] of area?.families || []) {
    for (const [id, title] of parts) {
      const v = area.views?.[id];
      if (!v) continue;
      const item = { key: `sections/${id}`, id, title, family, tpl: v[0], sec: v[1], blurb: v[2] || '' };
      items.push(item);
      byKey.set(item.key, item);
    }
  }
  if (!items.length) {
    library.innerHTML = '<p class="xz-small xz-text-muted">The sections did not load. Run the docs build and reload.</p>';
    return;
  }

  // ---- your page, kept in this browser ----
  // order: the sections' keys; words: for each of them, the words typed over its text ({ index: text }).
  let order = [];
  let words = [];
  try {
    const saved = JSON.parse(localStorage.getItem('xz-builder') || '[]');
    const typed = JSON.parse(localStorage.getItem('xz-builder-words') || '[]');
    saved.forEach((k, n) => {
      if (!byKey.has(k)) return;
      order.push(k);
      words.push(typed[n] && typeof typed[n] === 'object' ? typed[n] : {});
    });
  } catch {}
  const keep = () => {
    try {
      localStorage.setItem('xz-builder', JSON.stringify(order));
      localStorage.setItem('xz-builder-words', JSON.stringify(words));
    } catch {}
  };

  // ---- words that can be typed over ----
  // The same walk over a section's markup always finds the same elements in the same order, so an edit is kept as
  // the element's number. An element counts when it holds text and, besides that, at most icons.
  const TEXT = 'h1,h2,h3,h4,h5,h6,p,li,a,button,span,strong,em,small,b,dt,dd,th,td,figcaption,blockquote,cite,label,summary,time,div';
  const ICON = (el) => el.matches('i[data-xz-icon], svg, .xz-icon, br');
  const own = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join('').replace(/\s+/g, ' ').trim();
  const textual = (el) => el.matches(TEXT) && !el.closest('script, style, template, textarea, select, svg, code, pre') && [...el.children].every(ICON) && own(el) !== '';
  const setOwn = (el, text) => {
    const nodes = [...el.childNodes].filter((n) => n.nodeType === 3);
    const first = nodes.find((n) => n.nodeValue.trim()) || nodes[0];
    for (const n of nodes) if (n !== first) n.nodeValue = /^\s/.test(n.nodeValue) && n.nextSibling ? ' ' : '';
    first.nodeValue = first.nodeValue.replace(/\S[\s\S]*\S|\S/, text.replace(/\$/g, '$$$$'));
  };
  // Puts a section's typed words in; for the preview, also numbers each element that can be typed over.
  const reword = (html, typed, at) => {
    if (at < 0 && !Object.keys(typed).length) return html;
    const t = document.createElement('template');
    t.innerHTML = html;
    [...t.content.querySelectorAll('*')].filter(textual).forEach((el, n) => {
      if (typed[n] != null) setOwn(el, typed[n]);
      if (at >= 0) el.setAttribute('data-bd-t', `${at}.${n}`);
    });
    return t.innerHTML;
  };

  // ---- the list of sections to add ----
  const families = [...new Set(items.map((i) => i.family))];
  library.innerHTML = families
    .map((f) => `<section class="doc-builder__family" data-family="${esc(f)}"><h3 class="doc-builder__family-title">${esc(f)}</h3><ul class="doc-builder__items">${items
      .filter((i) => i.family === f)
      .map((i) => `<li class="doc-builder__item" data-words="${esc(`${i.title} ${i.family} ${i.blurb}`.toLowerCase())}"><div class="doc-builder__item-text"><a class="doc-builder__item-name" href="sections/${i.id}.html" target="_blank" rel="noopener">${esc(i.title)}</a><span>${esc(i.blurb)}</span></div><button class="xz-btn xz-btn--sm" type="button" data-add="${i.key}" aria-label="Add ${esc(i.title)}"><i data-xz-icon="plus" data-size="sm"></i>Add</button></li>`)
      .join('')}</ul></section>`)
    .join('');
  window.Xsenze?.init?.(library);
  $('#bd-q').addEventListener('input', (e) => {
    const words = e.target.value.toLowerCase().split(/\s+/).filter(Boolean);
    for (const li of library.querySelectorAll('.doc-builder__item')) li.hidden = !words.every((w) => li.dataset.words.includes(w));
    for (const s of library.querySelectorAll('.doc-builder__family')) s.hidden = !s.querySelector('.doc-builder__item:not([hidden])');
  });

  // ---- the template files, fetched once ----
  const texts = new Map();
  const tplUrl = (tpl) => new URL(`../templates/${tpl}.html`, location.href).href;
  const fetchTpl = (tpl) => {
    if (!texts.has(tpl)) texts.set(tpl, fetch(tplUrl(tpl)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status)))));
    return texts.get(tpl);
  };
  // Addresses in a section are written for its template's folder: make them whole addresses.
  const absolute = (html, base) =>
    html.replace(/\s(src|href|poster|action)="([^"]*)"/g, (m, name, v) => (!v || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(v) ? m : ` ${name}="${new URL(v, base).href}"`));
  // For the downloaded file: the kit's files from the CDN, everything else from this site.
  const published = (html) => {
    const here = `${location.origin}/`;
    return html
      .replace(new RegExp(`${here.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}dist/`, 'g'), `${urls.cdn || 'dist'}/`)
      .replace(new RegExp(here.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), 'g'), urls.site || here);
  };

  const compose = async (preview = false) => {
    const chosen = order.map((k) => byKey.get(k));
    const files = await Promise.all(chosen.map((i) => fetchTpl(i.tpl)));
    const heads = new Set();
    const styles = new Set();
    const bodies = [];
    chosen.forEach((item, n) => {
      const text = files[n].replace(/\r\n/g, '\n');
      const base = tplUrl(item.tpl);
      const head = (/<head>([\s\S]*?)<\/head>/.exec(text) || [, ''])[1];
      for (const tag of head.match(/<link[^>]+rel="stylesheet"[^>]*>|<script[^>]+src="[^"]+"[^>]*><\/script>/g) || []) heads.add(absolute(` ${tag}`, base).trim());
      for (const s of head.match(/<style>[\s\S]*?<\/style>/g) || []) styles.add(s);
      const m = new RegExp(`<!-- section:${item.sec} -->\\n([\\s\\S]*?)\\n<!-- /section:${item.sec} -->`).exec(text);
      bodies.push(`<!-- ${item.title} -->\n${absolute(reword(m ? m[1] : '', words[n] || {}, preview ? n : -1), base)}`);
    });
    // Stylesheets before scripts, each once.
    const tags = [...heads].sort((a, b) => a.startsWith('<script') - b.startsWith('<script'));
    return { head: [...tags, ...styles].join('\n'), body: bodies.join('\n\n') };
  };
  const pageHtml = ({ head, body }, theme) => `<!doctype html>
<html lang="en" data-theme="${theme}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>My page</title>
${head}
</head>
<body>
${body}
</body>
</html>
`;

  // ---- preview ----
  let theme = 'light';
  let width = 1280;
  const fit = () => {
    const room = screen.clientWidth;
    const scale = Math.min(1, room / width);
    frame.style.width = `${width}px`;
    frame.style.height = `${Math.round(screen.clientHeight / scale)}px`;
    frame.style.transform = scale < 1 ? `scale(${scale})` : '';
  };
  let drawn = 0;
  const draw = async () => {
    const ticket = ++drawn;
    const has = order.length > 0;
    empty.hidden = has;
    frame.hidden = !has;
    copyBtn.disabled = exportBtn.disabled = clearBtn.disabled = !has;
    if (!has) return;
    let parts;
    try {
      parts = await compose(true);
    } catch {
      say('A section did not load. Check your connection and try again.');
      return;
    }
    if (ticket !== drawn) return;
    const top = (() => {
      try {
        return frame.contentWindow.scrollY;
      } catch {
        return 0;
      }
    })();
    frame.srcdoc = pageHtml(parts, theme).replace('</body>', '<script>document.addEventListener("click", (e) => { if (e.target.closest("a[href]")) e.preventDefault(); });<\/script></body>');
    frame.onload = () => {
      try {
        frame.contentDocument.documentElement.dataset.theme = theme;
        frame.contentWindow.scrollTo(0, top);
        wire(frame.contentDocument);
      } catch {}
    };
    fit();
  };

  // ---- typing over the words in the preview ----
  let editing = false;
  const wire = (doc) => {
    if (doc.documentElement.dataset.bdWired) return;
    doc.documentElement.dataset.bdWired = '1';
    const style = doc.createElement('style');
    style.textContent = 'html[data-bd-edit] [data-bd-t]{outline:1px dashed color-mix(in srgb,currentColor 40%,transparent);outline-offset:2px;cursor:text}html[data-bd-edit] [data-bd-t]:hover,html[data-bd-edit] [data-bd-t]:focus{outline:2px solid #ff6300;outline-offset:2px}';
    doc.head.append(style);
    // While editing, a click puts the caret in the words instead of opening, sending or toggling anything.
    doc.addEventListener('click', (e) => {
      if (!editing) return;
      const el = e.target.closest('[data-bd-t]');
      e.preventDefault();
      e.stopPropagation();
      if (el && el.isContentEditable) el.focus();
    }, true);
    doc.addEventListener('keydown', (e) => {
      if (!editing || !e.target.closest?.('[data-bd-t]')) return;
      e.stopPropagation();
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        e.target.blur();
      }
    }, true);
    doc.addEventListener('focusout', (e) => {
      const el = e.target.closest?.('[data-bd-t]');
      if (!el || !editing) return;
      const [at, n] = el.dataset.bdT.split('.').map(Number);
      const text = own(el);
      if (!words[at] || !text) return;
      words[at][n] = text;
      keep();
      renderList();
    });
    setEditing(editing, doc);
  };
  const setEditing = (on, doc = frame.contentDocument) => {
    editing = on;
    if (!doc) return;
    doc.documentElement.toggleAttribute('data-bd-edit', on);
    for (const el of doc.querySelectorAll('[data-bd-t]')) {
      // Only elements that still hold just text and icons once the kit has started them.
      if (on && [...el.children].every(ICON)) el.setAttribute('contenteditable', 'plaintext-only');
      else el.removeAttribute('contenteditable');
    }
  };
  editBox?.addEventListener('change', () => {
    setEditing(editBox.checked);
    say(editBox.checked ? 'Edit words is on. Click any heading, paragraph, link or button in the preview and type.' : 'Edit words is off.');
  });

  // ---- the order list ----
  const renderList = () => {
    note.hidden = order.length > 0;
    list.innerHTML = order
      .map((k, n) => {
        const i = byKey.get(k);
        const typed = Object.keys(words[n] || {}).length;
        const reset = typed ? `<button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-reset="${n}" aria-label="Put back the words of ${esc(i.title)}" data-xz-tooltip="Put back the words"><i data-xz-icon="rotate-ccw" data-size="sm"></i></button>` : '';
        return `<li class="doc-builder__row"><span class="doc-builder__num">${n + 1}</span><span class="doc-builder__row-text"><strong>${esc(i.title)}</strong><span>${esc(i.family)}${typed ? ` · ${typed} ${typed === 1 ? 'edit' : 'edits'}` : ''}</span></span><span class="doc-builder__row-actions">${reset}<button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-move="-1" data-at="${n}" aria-label="Move ${esc(i.title)} up"${n === 0 ? ' disabled' : ''}><i data-xz-icon="arrow-up" data-size="sm"></i></button><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-move="1" data-at="${n}" aria-label="Move ${esc(i.title)} down"${n === order.length - 1 ? ' disabled' : ''}><i data-xz-icon="arrow-down" data-size="sm"></i></button><button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" data-remove="${n}" aria-label="Remove ${esc(i.title)}"><i data-xz-icon="x" data-size="sm"></i></button></span></li>`;
      })
      .join('');
    window.Xsenze?.init?.(list);
  };
  const changed = (message) => {
    keep();
    renderList();
    draw();
    if (message) say(message);
  };

  box.addEventListener('click', async (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      order.push(add.dataset.add);
      words.push({});
      return changed(`${byKey.get(add.dataset.add).title} added as section ${order.length}.`);
    }
    const move = e.target.closest('[data-move]');
    if (move) {
      const at = Number(move.dataset.at);
      const to = at + Number(move.dataset.move);
      if (to < 0 || to >= order.length) return;
      [order[at], order[to]] = [order[to], order[at]];
      [words[at], words[to]] = [words[to], words[at]];
      changed(`${byKey.get(order[to]).title} is now section ${to + 1}.`);
      list.querySelector(`[data-at="${to}"][data-move="${move.dataset.move}"]:not([disabled])`)?.focus() || list.querySelector(`[data-at="${to}"]`)?.focus();
      return;
    }
    const remove = e.target.closest('[data-remove]');
    if (remove) {
      const [k] = order.splice(Number(remove.dataset.remove), 1);
      words.splice(Number(remove.dataset.remove), 1);
      return changed(`${byKey.get(k).title} removed.`);
    }
    const reset = e.target.closest('[data-reset]');
    if (reset) {
      words[Number(reset.dataset.reset)] = {};
      return changed(`The words of ${byKey.get(order[Number(reset.dataset.reset)]).title} are back as they were.`);
    }
    if (e.target.closest('[data-bd-clear]')) {
      order = [];
      words = [];
      return changed('The page is empty.');
    }
    if (e.target.closest('[data-bd-starter]')) {
      order = ['navigation-1', 'hero-3', 'logos-2', 'features-2', 'how-it-works-1', 'pricing-1', 'testimonials-1', 'faq-1', 'cta-1', 'footer-1'].map((id) => `sections/${id}`).filter((k) => byKey.has(k));
      words = order.map(() => ({}));
      return changed('A sample page of ten sections is ready.');
    }
    const copy = e.target.closest('[data-bd-copy]');
    const save = e.target.closest('[data-bd-export]');
    if (!copy && !save) return;
    const html = published(pageHtml(await compose(), theme));
    if (copy) {
      const label = copy.querySelector('span');
      try {
        await navigator.clipboard.writeText(html);
        label.textContent = 'Copied';
      } catch {
        label.textContent = 'Could not copy';
      }
      setTimeout(() => (label.textContent = 'Copy code'), 1600);
      return;
    }
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([html], { type: 'text/html' })), download: 'my-page.html' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    say('my-page.html downloaded.');
  });
  box.addEventListener('change', (e) => {
    if (e.target.name === 'bd-width') {
      width = Number(e.target.value);
      fit();
    } else if (e.target.name === 'bd-theme') {
      theme = e.target.value;
      try {
        frame.contentDocument.documentElement.dataset.theme = theme;
      } catch {}
    }
  });
  new ResizeObserver(fit).observe(screen);
  renderList();
  draw();
})();
