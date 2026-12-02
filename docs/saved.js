// Saved page (docs/saved.html): the parts starred with Save, kept in this browser (xz-saved), sorted into named
// lists (xz-saved-lists). A list can be shared as a link (saved.html#name=…&parts=area/part,…); opening one shows
// its parts and offers to keep it as a list of your own. Nothing is sent anywhere: the link carries the list.
(() => {
  const box = document.querySelector('[data-doc-saved]');
  if (!box) return;
  const base = document.body.dataset.base || '';
  const site = window.XZ_SITE || {};
  const read = (key) => {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  };
  const write = (key, v) => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  };
  const valid = (href) => typeof href === 'string' && /^[\w-]+\/[\w-]+\.html$/.test(href);
  const items = () => read('xz-saved').filter((x) => valid(x?.href));
  const lists = () => read('xz-saved-lists').filter((l) => l && typeof l.id === 'string' && typeof l.name === 'string');
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // A part's name and where it lives, from the site data, for parts that arrive in a shared link.
  const describe = (href) => {
    const [area, file] = href.split('/');
    const id = file.replace(/\.html$/, '');
    const a = site.parts?.[area];
    for (const [fam, , parts] of a?.families || []) {
      const p = parts.find((x) => x[0] === id);
      if (p) return { href, title: p[1], where: `${a.label || area} · ${fam}` };
    }
    return null;
  };

  const ul = box.querySelector('.doc-saved__list');
  const out = box.querySelector('[data-doc-saved-count]');
  const clear = box.querySelector('[data-doc-saved-clear]');
  const none = box.querySelector('.doc-saved__empty');
  const chips = box.querySelector('[data-saved-lists]');
  const tools = box.querySelector('[data-saved-tools]');
  const shared = box.querySelector('[data-saved-shared]');
  const status = box.querySelector('[data-saved-status]');
  let view = '';
  const say = (t) => {
    status.textContent = '';
    setTimeout(() => (status.textContent = t), 30);
  };

  const card = (x, own) => {
    const ls = lists();
    const menu = own && ls.length
      ? `<details class="doc-saved__lists"><summary class="xz-btn xz-btn--ghost xz-btn--sm"><i data-xz-icon="list" data-size="sm"></i>Lists</summary><div class="doc-saved__menu">${ls.map((l) => `<label class="xz-check"><input type="checkbox" data-in-list="${esc(l.id)}" data-href="${esc(x.href)}"${(x.lists || []).includes(l.id) ? ' checked' : ''}><span>${esc(l.name)}</span></label>`).join('')}</div></details>`
      : '';
    const remove = own ? `<button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-unsave="${esc(x.href)}"><i data-xz-icon="x" data-size="sm"></i>Remove</button>` : '';
    return `<li class="doc-tile"><a class="doc-tile__link" href="${base}${esc(x.href)}"><span class="doc-tile__name">${esc(x.title)}</span></a><p class="doc-tile__where">${esc(x.where || '')}</p>${own ? `<p class="doc-tile__actions">${menu}${remove}</p>` : ''}</li>`;
  };

  const draw = () => {
    const all = items();
    const ls = lists();
    if (view && !ls.some((l) => l.id === view)) view = '';
    const shown = view ? all.filter((x) => (x.lists || []).includes(view)) : all;
    const n = (id) => all.filter((x) => (x.lists || []).includes(id)).length;
    chips.innerHTML = [`<button class="xz-chip" type="button" data-view="" aria-pressed="${!view}">All saved <small>${all.length}</small></button>`, ...ls.map((l) => `<button class="xz-chip" type="button" data-view="${esc(l.id)}" aria-pressed="${view === l.id}">${esc(l.name)} <small>${n(l.id)}</small></button>`)].join('');
    const current = ls.find((l) => l.id === view);
    tools.innerHTML = `<button class="xz-btn xz-btn--sm" type="button" data-new-list><i data-xz-icon="plus" data-size="sm"></i>New list</button>${shown.length ? `<button class="xz-btn xz-btn--sm" type="button" data-share><i data-xz-icon="share-2" data-size="sm"></i>Share ${current ? 'this list' : 'all'}</button>` : ''}${current ? `<button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-rename><i data-xz-icon="pencil" data-size="sm"></i>Rename</button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-delete-list><i data-xz-icon="trash-2" data-size="sm"></i>Delete list</button>` : ''}`;
    ul.innerHTML = shown.map((x) => card(x, true)).join('');
    out.textContent = all.length ? (current ? `${shown.length} in ${current.name}` : `${all.length} saved`) : 'Nothing saved yet';
    none.hidden = all.length > 0;
    clear.hidden = !all.length || Boolean(current);
    window.Xsenze?.init?.(box);
  };

  // ---- a list opened from a shared link ----
  const fromLink = () => {
    const p = new URLSearchParams(location.hash.slice(1));
    const parts = (p.get('parts') || '').split(',').filter(Boolean).map((h) => `${h}.html`).filter(valid).map(describe).filter(Boolean);
    if (!parts.length) return (shared.hidden = true);
    const name = (p.get('name') || 'Shared list').slice(0, 60);
    shared.hidden = false;
    shared.innerHTML = `<div class="doc-saved__shared-head"><div><p class="xz-overline">Shared with you</p><h2 class="doc-saved__shared-title">${esc(name)}</h2><p class="xz-small xz-text-muted">${parts.length} ${parts.length === 1 ? 'part' : 'parts'}. Keep them as a list of your own, in this browser.</p></div><div class="xz-row xz-gap-2"><button class="xz-btn xz-btn--primary xz-btn--sm" type="button" data-keep-shared><i data-xz-icon="star" data-size="sm"></i>Keep as my list</button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-close-shared>Close</button></div></div><ul class="doc-tiles">${parts.map((x) => card(x, false)).join('')}</ul>`;
    shared.dataset.name = name;
    shared.dataset.parts = JSON.stringify(parts);
    window.Xsenze?.init?.(shared);
  };

  const newId = () => `l${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  // A small form in the tools row asks for a list's name: for a new list, or to rename the open one.
  let naming = null;
  const askName = (mode, value = '') => {
    naming = mode;
    tools.innerHTML = `<form class="doc-saved__name" data-name-form><label class="xz-sr-only" for="saved-name">${mode === 'new' ? 'Name of the new list' : 'New name for the list'}</label><input class="xz-input xz-input--sm" id="saved-name" type="text" maxlength="60" required placeholder="${mode === 'new' ? 'Name of the new list' : ''}" value="${esc(value)}"><button class="xz-btn xz-btn--primary xz-btn--sm" type="submit">${mode === 'new' ? 'Create' : 'Rename'}</button><button class="xz-btn xz-btn--ghost xz-btn--sm" type="button" data-name-cancel>Cancel</button></form>`;
    tools.querySelector('input').focus();
  };

  box.addEventListener('click', async (e) => {
    const t = e.target;
    const v = t.closest('[data-view]');
    if (v) {
      view = v.dataset.view;
      return draw();
    }
    const un = t.closest('[data-unsave]');
    if (un) {
      write('xz-saved', items().filter((x) => x.href !== un.dataset.unsave));
      say('Removed.');
      return draw();
    }
    if (t.closest('[data-doc-saved-clear]')) {
      write('xz-saved', []);
      say('Everything is cleared.');
      return draw();
    }
    if (t.closest('[data-new-list]')) return askName('new');
    if (t.closest('[data-rename]')) return askName('rename', lists().find((x) => x.id === view)?.name || '');
    if (t.closest('[data-name-cancel]')) {
      naming = null;
      draw();
      return box.querySelector('[data-new-list]')?.focus();
    }
    if (t.closest('[data-delete-list]')) {
      const l = lists().find((x) => x.id === view);
      const yes = l && (window.Xsenze?.confirm ? await window.Xsenze.confirm({ title: `Delete ${l.name}?`, message: 'The list goes; the parts in it stay saved.', confirm: 'Delete list', danger: true }) : true);
      if (!yes) return;
      write('xz-saved-lists', lists().filter((x) => x.id !== view));
      write('xz-saved', items().map((x) => ({ ...x, lists: (x.lists || []).filter((id) => id !== view) })));
      view = '';
      say(`${l.name} is deleted.`);
      return draw();
    }
    if (t.closest('[data-share]')) {
      const l = lists().find((x) => x.id === view);
      const parts = (view ? items().filter((x) => (x.lists || []).includes(view)) : items()).map((x) => x.href.replace(/\.html$/, ''));
      const url = new URL('saved.html', location.href);
      url.hash = new URLSearchParams({ name: l ? l.name : 'Saved parts', parts: parts.join(',') }).toString();
      try {
        await navigator.clipboard.writeText(url.href);
        say('The link is copied. Anyone who opens it sees these parts; nothing else is shared.');
      } catch {
        say('Could not copy. The link is in the address bar now; copy it from there.');
        history.replaceState(null, '', url.href);
      }
      return;
    }
    if (t.closest('[data-keep-shared]')) {
      const parts = JSON.parse(shared.dataset.parts || '[]');
      const id = newId();
      write('xz-saved-lists', [...lists(), { id, name: shared.dataset.name }]);
      const mine = items();
      for (const p of parts) {
        const have = mine.find((x) => x.href === p.href);
        if (have) have.lists = [...new Set([...(have.lists || []), id])];
        else mine.push({ ...p, lists: [id] });
      }
      write('xz-saved', mine);
      view = id;
      shared.hidden = true;
      history.replaceState(null, '', location.pathname);
      say(`${shared.dataset.name} is now one of your lists.`);
      return draw();
    }
    if (t.closest('[data-close-shared]')) {
      shared.hidden = true;
      history.replaceState(null, '', location.pathname);
    }
  });
  box.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-name-form]')) return;
    e.preventDefault();
    const name = e.target.querySelector('input').value.trim().slice(0, 60);
    if (!name) return;
    if (naming === 'new') {
      const id = newId();
      write('xz-saved-lists', [...lists(), { id, name }]);
      view = id;
      say(`${name} is ready. Add parts to it from their Lists menu.`);
    } else write('xz-saved-lists', lists().map((x) => (x.id === view ? { ...x, name } : x)));
    naming = null;
    draw();
  });
  box.addEventListener('change', (e) => {
    const c = e.target.closest('[data-in-list]');
    if (!c) return;
    write('xz-saved', items().map((x) => (x.href === c.dataset.href ? { ...x, lists: c.checked ? [...new Set([...(x.lists || []), c.dataset.inList])] : (x.lists || []).filter((id) => id !== c.dataset.inList) } : x)));
    const l = lists().find((x) => x.id === c.dataset.inList);
    say(c.checked ? `Added to ${l?.name}.` : `Taken out of ${l?.name}.`);
    if (view) draw();
    else chips.querySelector(`[data-view="${CSS.escape(c.dataset.inList)}"] small`).textContent = items().filter((x) => (x.lists || []).includes(c.dataset.inList)).length;
  });
  addEventListener('hashchange', fromLink);
  fromLink();
  draw();
  addEventListener('load', draw);
})();
