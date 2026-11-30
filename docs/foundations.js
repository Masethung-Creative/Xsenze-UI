// Foundations: swatches, scales and tables read from the built tokens, so the pages always match the code.
// Loaded on the Foundations overview and on each of its part pages; each piece runs only where its element is.
document.addEventListener('DOMContentLoaded', () => {
  const { tokens, icons } = window.XZ_DOCS;
  const core = tokens.core;
  const keys = (prefix) => Object.keys(core).filter((k) => k.startsWith(prefix + '-'));
  const swatch = (name, css, value) => `<div class="doc-swatch"><div class="doc-swatch__chip" style="background:${css}"></div><div class="doc-swatch__name">${name}</div><div class="doc-swatch__value">${value}</div></div>`;

  for (const el of document.querySelectorAll('[data-palette]')) {
    el.innerHTML = keys(el.dataset.palette).map((k) => swatch(k, core[k], core[k])).join('');
  }
  // Theme swatches use the live variable, so they follow the theme switch.
  const paintTheme = () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    for (const el of document.querySelectorAll('[data-theme-tokens]')) {
      el.innerHTML = el.dataset.themeTokens.split(' ').map((k) => swatch('--xz-' + k, `var(--xz-${k})`, tokens[theme][k])).join('');
    }
  };
  paintTheme();
  document.addEventListener('xz:theme', paintTheme);

  const styles = [['xz-display', 'Display'], ['xz-h1', 'Heading 1'], ['xz-h2', 'Heading 2'], ['xz-h3', 'Heading 3'], ['xz-h4', 'Heading 4'], ['xz-h5', 'Heading 5'], ['xz-h6', 'Heading 6'], ['xz-lead', 'Lead paragraph'], ['xz-body', 'Body text'], ['xz-small', 'Small text'], ['xz-caption', 'Caption'], ['xz-overline', 'Overline label']];
  const typeStyles = document.getElementById('type-styles');
  if (typeStyles) typeStyles.innerHTML = styles.map(([c, t]) => `<div class="doc-scale__row"><code>.${c}</code><div class="${c} xz-truncate">${t}</div></div>`).join('');

  for (const el of document.querySelectorAll('[data-scale]')) {
    el.innerHTML = keys(el.dataset.scale).map((k) => {
      const demo = el.dataset.kind === 'text' ? `<div class="xz-truncate" style="font-size:${core[k]};line-height:1.2">Learn, build, ship</div>` : `<div class="doc-bar" style="width:${core[k]}"></div>`;
      return `<div class="doc-scale__row"><code>--xz-${k} · ${core[k]}</code>${demo}</div>`;
    }).join('');
  }
  for (const el of document.querySelectorAll('[data-token-table]')) {
    el.innerHTML = '<thead><tr><th>Token</th><th>Value</th></tr></thead><tbody>' + el.dataset.tokenTable.split(' ').flatMap(keys).map((k) => `<tr><td><code>--xz-${k}</code></td><td>${core[k]}</td></tr>`).join('') + '</tbody>';
  }
  const device = { sm: 'Large phones', md: 'Tablets', lg: 'Small laptops', xl: 'Desktops', '2xl': 'Wide screens' };
  const breakpoints = document.getElementById('breakpoints');
  if (breakpoints) breakpoints.innerHTML = keys('breakpoint').map((k) => { const n = k.replace('breakpoint-', ''); return `<tr><td><code>${n}</code></td><td>${core[k]}</td><td>${core['container-' + n]}</td><td>${device[n]}</td></tr>`; }).join('');

  const fill = (id, html) => {
    const el = document.querySelector(`#${id} .doc-example__preview`);
    if (el) el.innerHTML = html;
  };
  fill('radius-demo', ['none', 'sm', 'md', 'lg', 'full'].map((k) => `<div class="doc-box" style="border-radius:var(--xz-radius-${k})">${k}</div>`).join(''));
  fill('border-demo', ['1', '2', '4'].map((k) => `<div class="doc-box" style="border:var(--xz-border-width-${k}) solid var(--xz-text)">${k}px</div>`).join(''));
  fill('opacity-demo', keys('opacity').map((k) => `<div class="doc-box" style="border-color:var(--xz-border)"><span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:var(--xz-accent);color:var(--xz-on-accent);opacity:${core[k]}">${k.replace('opacity-', '')}</span></div>`).join(''));

  fill('aspect-demo', ['square', 'photo', 'video', 'wide', 'portrait'].map((k) => `<div style="flex:0 0 7rem"><div class="xz-aspect-${k}" style="display:flex;align-items:center;justify-content:center;background:var(--xz-surface-2);border:1px solid var(--xz-border-control);border-radius:var(--xz-radius-control);font-family:var(--xz-font-mono);font-size:var(--xz-font-size-xs);color:var(--xz-text-muted)">${core['aspect-' + k].replace(/\s/g, '')}</div><code style="display:block;margin-top:var(--xz-space-1);font-family:var(--xz-font-mono);font-size:0.6875rem;color:var(--xz-text-muted)">xz-aspect-${k}</code></div>`).join(''));

  const grid = document.getElementById('icon-grid');
  if (!grid) return;
  grid.innerHTML = icons.map((n) => `<button type="button" data-name="${n}">${Xsenze.icon(n, { size: 'lg' })}<span>${n}</span></button>`).join('');
  grid.addEventListener('click', async (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const markup = `<i data-xz-icon="${btn.dataset.name}"></i>`;
    await navigator.clipboard.writeText(markup).catch(() => {});
    Xsenze.toast({ title: 'Copied', message: markup, duration: 2500 });
  });
});
