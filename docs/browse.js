// Browse page (docs/browse.html, written by scripts/docs/parts.mjs): search, area and family filters, a sort,
// and tile previews drawn as the tiles scroll near. The choices live in the address (?area=&family=&q=&new=1&sort=),
// so a shared link or the Back button shows the same results. Opening a part keeps the list of results for that
// part's page, which offers "Back to results" and steps through them with Previous and Next (docs.js).
(() => {
  const box = document.querySelector('[data-doc-browse]');
  if (!box) return;
  const grid = box.querySelector('.doc-browse__grid');
  const tiles = [...grid.children];
  const order = new Map(tiles.map((t, i) => [t, i]));
  const total = tiles.length;
  const q = box.querySelector('#browse-q');
  const sort = box.querySelector('#browse-sort');
  const count = box.querySelector('#browse-count');
  const empty = box.querySelector('.doc-browse__empty');
  const areaChips = [...box.querySelectorAll('.doc-browse__chips:not(.doc-browse__families) button[data-area]')];
  const newChip = box.querySelector('button[data-new]');
  const groups = [...box.querySelectorAll('.doc-browse__families')];
  const famChips = groups.flatMap((g) => [...g.querySelectorAll('button[data-family]')]);

  const params = new URLSearchParams(location.search);
  const state = {
    area: areaChips.some((c) => c.dataset.area === params.get('area')) ? params.get('area') : '',
    family: famChips.some((c) => c.dataset.family && c.dataset.family === params.get('family')) ? params.get('family') : '',
    q: params.get('q') || '',
    fresh: params.get('new') === '1',
    sort: ['kind', 'az', 'new'].includes(params.get('sort')) ? params.get('sort') : 'kind',
  };
  // A family link names its area too.
  if (state.family) state.area = state.family.split(':')[0];
  q.value = state.q;
  sort.value = state.sort;

  // ---- previews: drawn when a tile comes near the screen, once ----
  const draw = (tile) => {
    const preview = tile.querySelector('.doc-tile__preview');
    const tpl = preview?.querySelector(':scope > template');
    if (!tpl) return;
    preview.append(tpl.content.cloneNode(true));
    tpl.remove();
    window.Xsenze?.init?.(preview);
  };
  const near = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        near.unobserve(e.target);
        draw(e.target);
      }
    }, { rootMargin: '400px 0px' })
    : null;
  if (near) tiles.forEach((t) => near.observe(t));
  else tiles.forEach(draw);

  // ---- the list of results, for "Back to results" on a part's page ----
  const remember = (shown) => {
    try {
      sessionStorage.setItem('xz-browse', JSON.stringify({
        url: location.href,
        list: shown.map((t) => [t.querySelector('.doc-tile__link').href, t.dataset.name, t.querySelector('.doc-tile__where')?.textContent || '']),
      }));
    } catch {}
  };

  const press = (chips, on) => chips.forEach((c) => c.setAttribute('aria-pressed', String(on(c))));
  const rank = {
    kind: (a, b) => order.get(a) - order.get(b),
    az: (a, b) => a.dataset.name.localeCompare(b.dataset.name, 'en'),
    new: (a, b) => b.hasAttribute('data-new') - a.hasAttribute('data-new') || order.get(a) - order.get(b),
  };
  let sorted = 'kind';
  const apply = () => {
    press(areaChips, (c) => c.dataset.area === state.area);
    newChip?.setAttribute('aria-pressed', String(state.fresh));
    for (const g of groups) {
      g.hidden = g.dataset.for !== state.area;
      if (!g.hidden) press([...g.querySelectorAll('button[data-family]')], (c) => c.dataset.family === state.family);
    }
    if (sorted !== state.sort) {
      sorted = state.sort;
      grid.append(...[...tiles].sort(rank[state.sort]));
    }
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = [];
    for (const t of [...grid.children]) {
      const ok = (!state.area || t.dataset.area === state.area)
        && (!state.family || t.dataset.family === state.family)
        && (!state.fresh || t.hasAttribute('data-new'))
        && words.every((w) => t.dataset.words.includes(w));
      t.hidden = !ok;
      if (ok) shown.push(t);
    }
    empty.hidden = shown.length > 0;
    count.textContent = shown.length === total ? `${total} parts` : `${shown.length} of ${total} parts`;
    const p = new URLSearchParams();
    if (state.area) p.set('area', state.area);
    if (state.family) p.set('family', state.family);
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.fresh) p.set('new', '1');
    if (state.sort !== 'kind') p.set('sort', state.sort);
    const query = p.toString();
    history.replaceState(history.state, '', `${location.pathname}${query ? `?${query}` : ''}`);
    remember(shown);
  };

  box.addEventListener('click', (e) => {
    const chip = e.target.closest('button[data-area], button[data-family], button[data-new], [data-browse-reset]');
    if (!chip) return;
    if (chip.hasAttribute('data-browse-reset')) {
      Object.assign(state, { area: '', family: '', q: '', fresh: false });
      q.value = '';
    } else if (chip.hasAttribute('data-new')) state.fresh = !state.fresh;
    else if (chip.hasAttribute('data-family')) state.family = chip.dataset.family;
    else {
      state.area = chip.dataset.area;
      state.family = '';
    }
    apply();
  });
  let timer = 0;
  q.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = q.value;
      apply();
    }, 120);
  });
  sort.addEventListener('change', () => {
    state.sort = sort.value;
    apply();
  });
  apply();
})();
