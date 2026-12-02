// Galleries that need a script:
//   data-xz-orbit: cards on a ring. The arrow keys, the buttons under it, a drag or a click on a side card turn it.
//     Only the front card is read by screen readers, and the new one is announced. Event: xz:orbit { index }.
//   data-xz-trail: the pointer leaves pictures behind it, taken in turn from a <template> inside. A number sets the
//     distance between pictures, in pixels (90). A mouse or pen only, and nothing with less motion.
//   data-xz-cursor-label="View": a small label follows the pointer over the element. Mouse or pen, with motion on.
import { $$, ready, finePointer, isRtl } from '../shared.js';

export function initGalleries(root, H) {
  for (const box of $$('[data-xz-orbit]', root)) {
    if (ready(box, 'Orbit')) continue;
    const cards = [...box.children];
    if (cards.length < 3) continue;
    const n = cards.length;
    const step = 360 / n;
    box.classList.add('xz-orbit');
    if (!box.hasAttribute('tabindex')) box.tabIndex = 0;
    if (!box.getAttribute('role')) box.setAttribute('role', 'group');
    if (!box.hasAttribute('aria-roledescription')) box.setAttribute('aria-roledescription', 'carousel');
    const ring = Object.assign(document.createElement('div'), { className: 'xz-orbit__ring' });
    ring.append(...cards);
    cards.forEach((c, i) => c.style.setProperty('--i', i * step));
    const bar = Object.assign(document.createElement('div'), { className: 'xz-orbit__bar' });
    const button = (dir, label, icon) => `<button class="xz-btn xz-btn--icon xz-btn--sm" type="button" data-dir="${dir}" aria-label="${label}"><i data-xz-icon="${icon}" data-size="sm"></i></button>`;
    bar.innerHTML = button(-1, 'Previous card', 'arrow-left') + button(1, 'Next card', 'arrow-right');
    const say = Object.assign(document.createElement('span'), { className: 'xz-sr-only' });
    say.setAttribute('role', 'status');
    box.append(ring, bar, say);
    window.Xsenze?.init?.(bar);
    let turn = 0;
    let index = 0;
    const size = () => {
      const w = cards[0].offsetWidth || 192;
      box.style.setProperty('--_r', `${Math.round(w / 2 / Math.tan(Math.PI / n) + w * 0.15)}px`);
    };
    const show = (announce) => {
      ring.style.setProperty('--_turn', turn);
      index = (((Math.round(turn / step)) % n) + n) % n;
      cards.forEach((c, i) => {
        const front = i === index;
        c.classList.toggle('is-front', front);
        c.setAttribute('aria-hidden', String(!front));
        if (front) c.removeAttribute('inert');
        else c.setAttribute('inert', '');
      });
      if (announce) {
        say.textContent = `Card ${index + 1} of ${n}`;
        H.fire(box, 'xz:orbit', { index });
      }
    };
    const go = (by) => {
      turn = Math.round(turn / step) * step + by * step;
      show(true);
    };
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-dir]');
      if (b) go(Number(b.dataset.dir));
    });
    box.addEventListener('keydown', (e) => {
      if (e.target !== box) return;
      const back = isRtl(box) ? 'ArrowRight' : 'ArrowLeft';
      const fwd = isRtl(box) ? 'ArrowLeft' : 'ArrowRight';
      if (e.key === fwd) go(1);
      else if (e.key === back) go(-1);
      else return;
      e.preventDefault();
    });
    // A drag turns the ring with the pointer; a short click on a side card brings it to the front.
    let start = null;
    ring.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      start = { x: e.clientX, turn, moved: false };
    });
    addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!start.moved && Math.abs(dx) < 6) return;
      if (!start.moved) ring.setPointerCapture?.(e.pointerId);
      start.moved = true;
      box.classList.add('is-dragging');
      turn = start.turn - dx * 0.35;
      ring.style.setProperty('--_turn', turn);
    });
    addEventListener('pointerup', (e) => {
      if (!start) return;
      const { moved } = start;
      start = null;
      box.classList.remove('is-dragging');
      if (moved) return go(0);
      const card = e.target.closest?.('.xz-orbit__ring > *');
      if (card && !card.classList.contains('is-front')) {
        let by = cards.indexOf(card) - index;
        if (by > n / 2) by -= n;
        if (by < -n / 2) by += n;
        go(by);
      }
    });
    ring.addEventListener('click', (e) => {
      if (box.classList.contains('is-dragging')) e.preventDefault();
    });
    size();
    show(false);
    new ResizeObserver(size).observe(cards[0]);
  }

  for (const area of $$('[data-xz-trail]', root)) {
    if (ready(area, 'Trail')) continue;
    const pics = [...(area.querySelector('template')?.content.querySelectorAll('img') || [])];
    if (!pics.length) continue;
    area.classList.add('xz-trail');
    const gap = parseFloat(area.getAttribute('data-xz-trail')) || 90;
    let last = null;
    let next = 0;
    const alive = [];
    area.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      const b = area.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      if (last && Math.hypot(x - last.x, y - last.y) < gap) return;
      last = { x, y };
      const pic = pics[next++ % pics.length].cloneNode();
      pic.className = 'xz-trail__pic';
      pic.alt = '';
      pic.setAttribute('aria-hidden', 'true');
      pic.style.left = `${x}px`;
      pic.style.top = `${y}px`;
      pic.style.setProperty('--_spin', `${(Math.random() * 16 - 8).toFixed(1)}deg`);
      area.append(pic);
      alive.push(pic);
      const out = (p) => {
        p.classList.add('is-out');
        setTimeout(() => p.remove(), 500);
      };
      setTimeout(() => alive.includes(pic) && (alive.splice(alive.indexOf(pic), 1), out(pic)), 700);
      if (alive.length > 7) out(alive.shift());
    });
    area.addEventListener('pointerleave', () => (last = null));
  }

  const labelled = $$('[data-xz-cursor-label]', root).filter((el) => !ready(el, 'CursorLabel'));
  if (!labelled.length) return;
  let pill = document.querySelector('.xz-cursor-label');
  if (!pill) {
    pill = Object.assign(document.createElement('span'), { className: 'xz-cursor-label' });
    pill.setAttribute('aria-hidden', 'true');
    document.body.append(pill);
  }
  let x = 0, y = 0, px = 0, py = 0, frame = 0;
  const follow = () => {
    px += (x - px) * 0.3;
    py += (y - py) * 0.3;
    pill.style.transform = `translate(${px}px, ${py}px)`;
    frame = Math.abs(x - px) + Math.abs(y - py) > 0.3 ? requestAnimationFrame(follow) : 0;
  };
  for (const el of labelled) {
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      pill.textContent = el.getAttribute('data-xz-cursor-label') || 'View';
      px = x = e.clientX;
      py = y = e.clientY;
      pill.style.transform = `translate(${px}px, ${py}px)`;
      pill.classList.add('is-on');
      el.classList.add('is-cursor-labelled');
    });
    el.addEventListener('pointermove', (e) => {
      if (!el.classList.contains('is-cursor-labelled')) return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(follow);
    });
    el.addEventListener('pointerleave', () => {
      pill.classList.remove('is-on');
      el.classList.remove('is-cursor-labelled');
    });
  }
}
