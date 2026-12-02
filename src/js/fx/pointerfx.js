// Pointer effects that follow a mouse or pen (never a touch), and stand still with less motion.
//   data-xz-spotlight: a soft light follows the pointer over the box.
//   data-xz-tilt: the box leans towards the pointer with a glare. A number sets the most it leans, in degrees (10).
//   data-xz-magnet: a button or link leans towards the pointer as it comes near. A number sets how far, in pixels (8).
//   data-xz-cursor: on a section or body, a ring follows the pointer and grows over links and buttons.
import { $$, ready, clamp, finePointer } from '../shared.js';

const at = (e, el) => {
  const b = el.getBoundingClientRect();
  return { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height };
};

export function initPointerFx(root, H) {
  const live = (e) => e.pointerType !== 'touch' && finePointer() && H.motionOn();

  for (const el of $$('[data-xz-spotlight]', root)) {
    if (ready(el, 'Spotlight')) continue;
    el.addEventListener('pointermove', (e) => {
      if (!live(e)) return;
      const p = at(e, el);
      el.style.setProperty('--xz-spot-x', `${(p.x * 100).toFixed(1)}%`);
      el.style.setProperty('--xz-spot-y', `${(p.y * 100).toFixed(1)}%`);
    });
  }

  for (const el of $$('[data-xz-tilt]', root)) {
    if (ready(el, 'Tilt')) continue;
    const most = parseFloat(el.getAttribute('data-xz-tilt')) || 10;
    const rest = () => {
      el.classList.remove('is-over');
      for (const [k, v] of [['--_rx', '0deg'], ['--_ry', '0deg'], ['--_g', '0']]) el.style.setProperty(k, v);
    };
    el.addEventListener('pointermove', (e) => {
      if (!live(e)) return;
      const p = at(e, el);
      el.classList.add('is-over');
      el.style.setProperty('--_rx', `${((0.5 - p.y) * most * 1.6).toFixed(2)}deg`);
      el.style.setProperty('--_ry', `${((p.x - 0.5) * most * 2).toFixed(2)}deg`);
      el.style.setProperty('--_gx', `${(p.x * 100).toFixed(1)}%`);
      el.style.setProperty('--_gy', `${(p.y * 100).toFixed(1)}%`);
      el.style.setProperty('--_g', '1');
    });
    el.addEventListener('pointerleave', rest);
    H.onMotion((on) => on || rest());
  }

  for (const el of $$('[data-xz-magnet]', root)) {
    if (ready(el, 'Magnet')) continue;
    const pull = parseFloat(el.getAttribute('data-xz-magnet')) || 8;
    const rest = () => {
      el.style.setProperty('--_mx', '0px');
      el.style.setProperty('--_my', '0px');
    };
    el.addEventListener('pointermove', (e) => {
      if (!live(e)) return;
      const p = at(e, el);
      el.style.setProperty('--_mx', `${(clamp(p.x, 0, 1) - 0.5) * 2 * pull}px`);
      el.style.setProperty('--_my', `${(clamp(p.y, 0, 1) - 0.5) * 2 * pull}px`);
    });
    el.addEventListener('pointerleave', rest);
  }

  for (const area of $$('[data-xz-cursor]', root)) {
    if (ready(area, 'Cursor')) continue;
    const ring = Object.assign(document.createElement('span'), { className: 'xz-cursor-ring' });
    ring.setAttribute('aria-hidden', 'true');
    document.body.append(ring);
    let x = 0, y = 0, rx = 0, ry = 0, frame = 0;
    const step = () => {
      rx += (x - rx) * 0.25;
      ry += (y - ry) * 0.25;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    area.addEventListener('pointermove', (e) => {
      if (!live(e)) return ring.classList.remove('is-on');
      x = e.clientX;
      y = e.clientY;
      ring.classList.add('is-on');
      ring.classList.toggle('is-big', Boolean(e.target.closest('a, button, [role="button"], input, select, textarea, label')));
      if (!frame) frame = requestAnimationFrame(step);
    });
    area.addEventListener('pointerleave', () => ring.classList.remove('is-on'));
  }
}
