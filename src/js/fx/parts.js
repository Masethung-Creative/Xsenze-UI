// More parts:
//   data-xz-dock: icon links that grow as a mouse or pen passes along the row. Each link needs an aria-label.
//   data-xz-globe: a dotted sphere on a canvas that turns slowly, with a pin for each li[data-lat][data-lon] in its
//     list of places (the list stays as the text version). Drag to turn it. Still with less motion.
//   data-xz-statemap: India's states and union territories as tiles, shaded by the numbers in the table inside
//     (tr[data-state="KA"] with the number in its last cell). The table stays for screen readers and a button shows it.
//   data-xz-ringline: an ordered list of steps placed around a circle; the chosen step's words show in the middle.
//     Arrow keys move between steps. A list again when there is not room for the circle.
import { $$, ready, clamp, finePointer } from '../shared.js';

// Each state or union territory: its name and its tile, as [row, column] on an 8-column grid.
const STATES = {
  JK: ['Jammu and Kashmir', 0, 2], LA: ['Ladakh', 0, 3], CH: ['Chandigarh', 1, 0], PB: ['Punjab', 1, 1], HP: ['Himachal Pradesh', 1, 2], UK: ['Uttarakhand', 1, 3],
  HR: ['Haryana', 2, 1], DL: ['Delhi', 2, 2], UP: ['Uttar Pradesh', 2, 3], BR: ['Bihar', 2, 4], SK: ['Sikkim', 2, 5], AR: ['Arunachal Pradesh', 2, 7],
  RJ: ['Rajasthan', 3, 1], MP: ['Madhya Pradesh', 3, 2], CG: ['Chhattisgarh', 3, 3], JH: ['Jharkhand', 3, 4], WB: ['West Bengal', 3, 5], AS: ['Assam', 3, 6], NL: ['Nagaland', 3, 7],
  DN: ['Dadra and Nagar Haveli and Daman and Diu', 4, 0], GJ: ['Gujarat', 4, 1], MH: ['Maharashtra', 4, 2], OD: ['Odisha', 4, 4], ML: ['Meghalaya', 4, 6], MN: ['Manipur', 4, 7],
  GA: ['Goa', 5, 1], KA: ['Karnataka', 5, 2], TG: ['Telangana', 5, 3], AP: ['Andhra Pradesh', 5, 4], TR: ['Tripura', 5, 6], MZ: ['Mizoram', 5, 7],
  LD: ['Lakshadweep', 6, 0], KL: ['Kerala', 6, 2], TN: ['Tamil Nadu', 6, 3], PY: ['Puducherry', 6, 4], AN: ['Andaman and Nicobar Islands', 6, 6],
};

const live = (e, H) => e.pointerType !== 'touch' && finePointer() && H.motionOn();

export function initParts(root, H) {
  for (const dock of $$('[data-xz-dock]', root)) {
    if (ready(dock, 'Dock')) continue;
    dock.classList.add('xz-dock');
    const items = $$('.xz-dock__item', dock);
    const rest = () => items.forEach((i) => i.style.removeProperty('--_s'));
    dock.addEventListener('pointermove', (e) => {
      if (!live(e, H)) return;
      const reach = items[0]?.offsetWidth * 2.5 || 120;
      for (const i of items) {
        const b = i.getBoundingClientRect();
        const d = Math.abs(e.clientX - (b.left + b.width / 2));
        i.style.setProperty('--_s', (1 + 0.6 * clamp(1 - d / reach)).toFixed(3));
      }
    });
    dock.addEventListener('pointerleave', rest);
    H.onMotion((on) => on || rest());
  }

  for (const box of $$('[data-xz-globe]', root)) {
    if (ready(box, 'Globe')) continue;
    box.classList.add('xz-globe');
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    box.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const pins = $$('li[data-lat][data-lon]', box).map((li) => {
      const la = (parseFloat(li.dataset.lat) * Math.PI) / 180;
      const lo = (parseFloat(li.dataset.lon) * Math.PI) / 180;
      return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
    });
    // Dots spread evenly over the sphere.
    const N = 900;
    const dots = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / N;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    const start = pins.length ? Math.atan2(pins[0][0], pins[0][2]) : 0;
    let turn = -start;
    const tilt = -0.35;
    let ink = '#888';
    let pinInk = '#f60';
    const colours = () => {
      const cs = getComputedStyle(box);
      ink = cs.color;
      pinInk = cs.getPropertyValue('--xz-accent-2').trim() || pinInk;
    };
    const project = ([x, y, z]) => {
      const cx = x * Math.cos(turn) + z * Math.sin(turn);
      const cz = -x * Math.sin(turn) + z * Math.cos(turn);
      const yy = y * Math.cos(tilt) - cz * Math.sin(tilt);
      const zz = y * Math.sin(tilt) + cz * Math.cos(tilt);
      return [cx, yy, zz];
    };
    let size = 0;
    const draw = () => {
      const w = canvas.clientWidth;
      const dpr = Math.min(2, devicePixelRatio || 1);
      if (Math.round(w * dpr) !== canvas.width) {
        canvas.width = canvas.height = Math.round(w * dpr);
        size = w;
      }
      const r = (size / 2) * 0.92;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = ink;
      for (const d of dots) {
        const [x, y, z] = project(d);
        if (z < -0.15) continue;
        ctx.globalAlpha = 0.12 + 0.55 * clamp((z + 0.15) / 1.15);
        ctx.beginPath();
        ctx.arc(size / 2 + x * r, size / 2 - y * r, 1.1 + z * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = pinInk;
      ctx.strokeStyle = pinInk;
      for (const p of pins) {
        const [x, y, z] = project(p);
        if (z < 0) continue;
        const px = size / 2 + x * r;
        const py = size / 2 - y * r;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    };
    let on = false;
    let frame = 0;
    let last = 0;
    const loop = (t) => {
      frame = 0;
      if (!on || !H.motionOn() || box.classList.contains('is-dragging')) return;
      turn += Math.min(50, t - (last || t)) * 0.00012;
      last = t;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      last = 0;
      if (!frame) frame = requestAnimationFrame(loop);
    };
    H.watch(box, (v) => {
      on = v;
      if (v) {
        colours();
        draw();
        run();
      }
    });
    H.onMotion(() => (draw(), run()));
    const themed = new MutationObserver(() => (colours(), draw()));
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (box.parentElement?.closest('[data-theme]')) themed.observe(box.parentElement.closest('[data-theme]'), { attributes: true, attributeFilter: ['data-theme'] });
    let grab = null;
    canvas.addEventListener('pointerdown', (e) => {
      grab = { x: e.clientX, turn };
      canvas.setPointerCapture(e.pointerId);
      box.classList.add('is-dragging');
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!grab) return;
      turn = grab.turn + (e.clientX - grab.x) * 0.01;
      draw();
    });
    const drop = () => {
      grab = null;
      box.classList.remove('is-dragging');
      run();
    };
    canvas.addEventListener('pointerup', drop);
    canvas.addEventListener('pointercancel', drop);
    new ResizeObserver(draw).observe(canvas);
  }

  for (const map of $$('[data-xz-statemap]', root)) {
    if (ready(map, 'StateMap')) continue;
    const table = map.querySelector('table');
    if (!table) continue;
    const values = {};
    for (const tr of $$('tr[data-state]', table)) {
      const v = parseFloat(tr.lastElementChild.textContent.replace(/[^\d.-]/g, ''));
      if (!Number.isNaN(v)) values[tr.dataset.state.toUpperCase()] = { v, text: tr.lastElementChild.textContent.trim(), name: tr.querySelector('th')?.textContent.trim() };
    }
    const nums = Object.values(values).map((x) => x.v);
    const lo = Math.min(...nums);
    const hi = Math.max(...nums);
    const unit = map.getAttribute('data-xz-statemap') || '';
    const grid = document.createElement('div');
    grid.className = 'xz-statemap__grid';
    grid.setAttribute('aria-hidden', 'true');
    grid.style.setProperty('--_cols', 8);
    grid.innerHTML = Object.entries(STATES)
      .map(([code, [name, row, col]]) => {
        const x = values[code];
        const share = x ? (hi === lo ? 1 : 0.15 + 0.85 * ((x.v - lo) / (hi - lo))) : 0;
        return `<span class="xz-statemap__tile${x ? '' : ' is-empty'}" data-code="${code}" style="grid-area: ${row + 1} / ${col + 1}; --_v: ${share.toFixed(3)}${share > 0.55 ? '; --_ink: var(--xz-on-accent-2, #111)' : ''}" title="${name}${x ? `: ${x.text}${unit}` : ''}">${code}</span>`;
      })
      .join('');
    const readout = Object.assign(document.createElement('p'), { className: 'xz-statemap__readout' });
    readout.setAttribute('aria-hidden', 'true');
    const legend = document.createElement('div');
    legend.className = 'xz-statemap__legend';
    legend.setAttribute('aria-hidden', 'true');
    legend.innerHTML = `<span>${lo.toLocaleString('en-IN')}${unit}</span><i></i><span>${hi.toLocaleString('en-IN')}${unit}</span>`;
    const toggle = Object.assign(document.createElement('button'), { type: 'button', className: 'xz-btn xz-btn--ghost xz-btn--sm', textContent: 'Show as a table' });
    toggle.setAttribute('aria-pressed', 'false');
    map.classList.add('xz-statemap', 'is-live');
    map.prepend(grid, readout, legend, toggle);
    grid.addEventListener('pointerover', (e) => {
      const t = e.target.closest('.xz-statemap__tile');
      if (!t) return;
      const x = values[t.dataset.code];
      readout.textContent = `${STATES[t.dataset.code][0]}: ${x ? x.text + unit : 'no figure'}`;
    });
    grid.addEventListener('pointerleave', () => (readout.textContent = ''));
    toggle.addEventListener('click', () => {
      const table = map.classList.toggle('is-live');
      toggle.setAttribute('aria-pressed', String(!table));
    });
  }

  for (const ring of $$('[data-xz-ringline]', root)) {
    if (ready(ring, 'Ringline')) continue;
    const list = ring.querySelector('ol, ul');
    const steps = list ? [...list.children] : [];
    if (steps.length < 3) continue;
    ring.classList.add('xz-ringline');
    list.classList.add('xz-ringline__steps');
    const centre = Object.assign(document.createElement('div'), { className: 'xz-ringline__centre' });
    centre.setAttribute('role', 'tabpanel');
    centre.setAttribute('aria-live', 'polite');
    const dots = steps.map((li, i) => {
      li.classList.add('xz-ringline__step');
      li.style.setProperty('--_t', `${(360 / steps.length) * i}deg`);
      const body = document.createElement('div');
      body.className = 'xz-ringline__body';
      body.append(...li.childNodes);
      const dot = Object.assign(document.createElement('button'), { type: 'button', className: 'xz-ringline__dot', textContent: li.dataset.label || String(i + 1) });
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', body.querySelector('h1, h2, h3, h4, h5, h6, strong')?.textContent.trim() || `Step ${i + 1}`);
      li.append(dot, body);
      return dot;
    });
    ring.append(centre);
    const pick = (n, focus) => {
      dots.forEach((d, i) => {
        d.setAttribute('aria-selected', String(i === n));
        d.tabIndex = i === n ? 0 : -1;
      });
      centre.innerHTML = steps[n].querySelector('.xz-ringline__body').innerHTML;
      if (focus) dots[n].focus();
    };
    list.addEventListener('click', (e) => {
      const d = e.target.closest('.xz-ringline__dot');
      if (d) pick(dots.indexOf(d));
    });
    list.addEventListener('keydown', (e) => {
      const at = dots.indexOf(document.activeElement);
      if (at < 0) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) pick((at + step + dots.length) % dots.length, true);
      else if (e.key === 'Home') pick(0, true);
      else if (e.key === 'End') pick(dots.length - 1, true);
      else return;
      e.preventDefault();
    });
    // The circle needs room; with less, the steps go back to a list.
    const fit = () => {
      const wide = ring.parentElement.clientWidth >= 280;
      ring.classList.toggle('is-live', wide);
      list.setAttribute('role', wide ? 'tablist' : 'list');
      steps.forEach((li) => li.setAttribute('role', wide ? 'presentation' : 'listitem'));
      dots.forEach((d) => (d.hidden = !wide));
      centre.hidden = !wide;
    };
    pick(0);
    fit();
    new ResizeObserver(fit).observe(ring.parentElement);
  }
}
