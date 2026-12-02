// Background builder (docs/backgrounds.html): pick one of the kit's backgrounds, tune its colours, pace and size,
// see it behind a hero in light or dark, and copy the markup. The effects files draw it, so the preview is the real thing.
(() => {
  const box = document.querySelector('[data-doc-bgbuilder]');
  if (!box) return;
  const KINDS = {
    aurora: { label: 'Aurora', cls: 'xz-aurora', colours: true, pace: true },
    gridlines: { label: 'Grid lines', cls: 'xz-gridlines', grid: true, pan: true, pace: true },
    dots: { label: 'Grid of dots', cls: 'xz-gridlines xz-gridlines--dots', grid: true, pan: true, pace: true },
    beams: { label: 'Light beams', cls: 'xz-beams', glow: true, pace: true },
    mesh: { label: 'Mesh', cls: 'xz-mesh', glow: true },
    rings: { label: 'Rings', cls: 'xz-rings', glow: true, pace: true },
    stars: { label: 'Stars', cls: 'xz-stars', pace: true, dark: true },
    waves: { label: 'Waves', canvas: 'waves', glow: true, pace: true },
    lines: { label: 'Flowing lines', canvas: 'lines', glow: true, pace: true },
    surface: { label: 'Dotted surface', canvas: 'dots', glow: true, pace: true },
  };
  const $ = (s) => box.querySelector(s);
  const preview = $('[data-bg-preview]');
  const code = $('[data-bg-code]');
  const state = { kind: 'aurora', a: '#3b82f6', b: '#22c55e', c: '#ff6300', glow: '#ff6300', pace: 1, grid: 2.5, pan: false, theme: 'dark', title: 'Admissions open for 2027' };
  try {
    Object.assign(state, JSON.parse(localStorage.getItem('xz-bgbuilder') || '{}'));
  } catch {}
  if (!KINDS[state.kind]) state.kind = 'aurora';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  $('[data-bg-kinds]').innerHTML = Object.entries(KINDS)
    .map(([k, v]) => `<label class="doc-bgkind"><input type="radio" name="bg-kind" value="${k}"${k === state.kind ? ' checked' : ''}><span>${v.label}</span></label>`)
    .join('');

  const markup = () => {
    const k = KINDS[state.kind];
    const vars = [];
    if (k.colours) vars.push(`--xz-aurora-a: ${state.a}`, `--xz-aurora-b: ${state.b}`, `--xz-aurora-c: ${state.c}`);
    if (k.glow && state.glow.toLowerCase() !== '#ff6300') vars.push(`--xz-accent-2: ${state.glow}`);
    if (k.grid) vars.push(`--xz-grid-size: ${state.grid}rem`);
    if (k.pace && Number(state.pace) !== 1) vars.push(`--xz-bg-pace: ${state.pace}`);
    const cls = k.cls ? ` class="${k.cls}${k.pan && state.pan ? ' xz-gridlines--pan' : ''}"` : '';
    const canvas = k.canvas ? ` data-xz-canvasbg="${k.canvas}"` : '';
    const style = [...vars, 'padding: 6rem 1.5rem', 'text-align: center'].join('; ');
    return `<section${cls}${canvas} style="${style}">
  <div class="xz-container xz-stack xz-gap-4" style="align-items: center">
    <p class="xz-overline">Sunrise Public School</p>
    <h1 class="xz-display" style="margin: 0">${esc(state.title)}</h1>
    <p class="xz-lead" style="margin: 0">Classes from Nursery to 12, with the next open day on Saturday.</p>
    <div class="xz-row xz-gap-3" style="justify-content: center"><a class="xz-btn xz-btn--primary" href="#">Apply now</a><a class="xz-btn" href="#">Book a visit</a></div>
  </div>
</section>`;
  };
  const draw = () => {
    const k = KINDS[state.kind];
    for (const el of box.querySelectorAll('[data-bg-when]')) el.hidden = !el.dataset.bgWhen.split(' ').some((w) => k[w]);
    for (const el of box.querySelectorAll('[data-bg-set]')) {
      const key = el.dataset.bgSet;
      if (el.type === 'checkbox') el.checked = Boolean(state[key]);
      else if (el.type === 'radio') el.checked = el.value === state[key];
      else el.value = state[key];
    }
    for (const o of box.querySelectorAll('output[data-bg-out]')) o.textContent = o.dataset.bgOut === 'pace' ? `${state.pace}×` : `${state.grid} rem`;
    box.querySelector('[data-bg-note]').hidden = !k.dark || state.theme === 'dark';
    const html = markup();
    preview.dataset.theme = state.theme;
    preview.innerHTML = html;
    window.Xsenze?.init?.(preview);
    code.value = `${k.canvas ? '<!-- Needs xsenze-fx.min.css and xsenze-fx.min.js after the kit\'s files. -->' : '<!-- Needs xsenze-fx.min.css after the kit\'s stylesheet. -->'}\n${html}\n`;
    try {
      localStorage.setItem('xz-bgbuilder', JSON.stringify(state));
    } catch {}
  };
  box.addEventListener('input', (e) => {
    const t = e.target;
    if (t.name === 'bg-kind') state.kind = t.value;
    else if (t.dataset.bgSet) state[t.dataset.bgSet] = t.type === 'checkbox' ? t.checked : t.type === 'range' ? Number(t.value) : t.value;
    else return;
    draw();
  });
  const status = $('[data-bg-status]');
  $('[data-bg-copy]').addEventListener('click', async (e) => {
    const label = e.currentTarget.querySelector('span');
    try {
      await navigator.clipboard.writeText(code.value);
      label.textContent = 'Copied';
      status.textContent = 'The section is copied.';
    } catch {
      label.textContent = 'Could not copy';
    }
    setTimeout(() => (label.textContent = 'Copy code'), 1600);
  });
  $('[data-bg-reset]').addEventListener('click', () => {
    Object.assign(state, { kind: 'aurora', a: '#3b82f6', b: '#22c55e', c: '#ff6300', glow: '#ff6300', pace: 1, grid: 2.5, pan: false, theme: 'dark' });
    draw();
    status.textContent = 'Back to the start.';
  });
  draw();
})();
