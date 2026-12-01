// Hanging pass: an ID card on a strap. Drag it and it swings, then settles on a spring; the card lags a little behind
// the strap and leans as it moves. A click, Enter or Space turns it over when it has a back. The arrow keys give it a
// push. With less motion it hangs still and turns over without moving. Event: xz:turn { turned }.
import { $$, ready, nextId, clamp } from '../shared.js';

export function initLanyards(root, H) {
  for (const box of $$('[data-xz-lanyard]', root)) {
    if (ready(box, 'Lanyard')) continue;
    const rig = box.querySelector('.xz-lanyard__rig');
    const card = box.querySelector('.xz-lanyard__card');
    if (!rig || !card) continue;
    box.classList.add('xz-lanyard');
    const front = card.querySelector('.xz-lanyard__face--front');
    const back = card.querySelector('.xz-lanyard__face--back');
    const strap = rig.querySelector('.xz-lanyard__strap');
    if (!box.hasAttribute('tabindex')) box.tabIndex = 0;
    if (!box.getAttribute('role')) box.setAttribute('role', 'group');
    const hint = Object.assign(document.createElement('span'), { className: 'xz-sr-only', id: nextId('lanyard') });
    hint.textContent = `Drag it or use the arrow keys to swing it.${back ? ' Enter turns it over.' : ''}`;
    box.append(hint);
    box.setAttribute('aria-describedby', [box.getAttribute('aria-describedby'), hint.id].filter(Boolean).join(' '));
    back?.setAttribute('aria-hidden', 'true');

    // t: the strap's angle (radians) and w its speed; r: the card's own angle under the clip; s: how far the strap stretches;
    // f: the turn, 0 or 180 degrees; q: how far the strap twists (degrees), most at its foot, as the card spins under it.
    let t = 0, w = 0, r = 0, rv = 0, s = 0, sv = 0, f = 0, fv = 0, q = 0, qv = 0;
    let turned = false, drag = null, frame = 0, last = 0;
    const show = () => {
      rig.style.setProperty('--_t', `${t.toFixed(4)}rad`);
      rig.style.setProperty('--_s', `${s.toFixed(1)}px`);
      card.style.setProperty('--_r', `${r.toFixed(4)}rad`);
      card.style.setProperty('--_f', `${f.toFixed(2)}deg`);
      card.style.setProperty('--_y', `${clamp(w * 6, -18, 18).toFixed(2)}deg`);
      // The light on the plastic moves as the pass swings and leans.
      card.style.setProperty('--_g', clamp(t * 1.4 + r + w * 0.12, -1.5, 1.5).toFixed(3));
      // The twisted strap narrows towards its foot, never thinner than its edge, and darkens where it turns away; the clip
      // turns with it.
      const a = (q * Math.PI) / 180;
      rig.style.setProperty('--_k', Math.max(0.3, Math.abs(Math.cos(a))).toFixed(3));
      rig.style.setProperty('--_d', Math.min(1, Math.abs(Math.sin(a)) * 1.2).toFixed(3));
      if (strap) {
        if (Math.abs(q) < 0.5) strap.style.clipPath = '';
        else {
          const side = [];
          for (let i = 0; i <= 8; i++) {
            const k = i / 8;
            side.push([k * 100, 50 * Math.max(0.36, Math.abs(Math.cos(a * k * k)))]);
          }
          strap.style.clipPath = `polygon(${side.map(([y, h]) => `${(50 - h).toFixed(1)}% ${y}%`).concat(side.reverse().map(([y, h]) => `${(50 + h).toFixed(1)}% ${y}%`)).join(',')})`;
        }
      }
    };
    const step = (now) => {
      frame = 0;
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      const before = w;
      if (drag) {
        const next = t + (drag.t - t) * 0.35;
        w = (next - t) / dt;
        t = next;
        s += (drag.s - s) * 0.35;
        sv = 0;
      } else {
        w += (-16 * Math.sin(t) - 1.1 * w) * dt;
        t += w * dt;
        sv += (-120 * s - 8 * sv) * dt;
        s += sv * dt;
      }
      const push = clamp((w - before) / dt, -60, 60);
      rv += (-70 * r - 7 * rv - 0.45 * push) * dt;
      r += rv * dt;
      const goal = turned ? 180 : 0;
      fv += (90 * (goal - f) - 9 * fv) * dt;
      f += fv * dt;
      // The strap is a soft torsion spring: the card's spin and sway wind it up, and it unwinds with a wobble.
      qv += (120 * (fv * 0.12 + w * 5 - q) - 10 * qv) * dt;
      q += qv * dt;
      show();
      if (drag || Math.abs(t) + Math.abs(w) + Math.abs(r) + Math.abs(rv) > 0.002 || Math.abs(s) + Math.abs(sv) > 0.05 || Math.abs(goal - f) + Math.abs(fv) + Math.abs(q) + Math.abs(qv) > 0.05) go();
      else {
        t = w = r = rv = s = sv = fv = q = qv = 0;
        f = goal;
        show();
      }
    };
    const go = () => {
      if (frame) return;
      if (!last || performance.now() - last > 100) last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const settle = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      t = w = r = rv = s = sv = fv = q = qv = 0;
      f = turned ? 180 : 0;
      show();
    };
    const turn = (to = !turned) => {
      if (!back || to === turned) return;
      turned = to;
      box.classList.toggle('is-turned', turned);
      front?.setAttribute('aria-hidden', String(turned));
      back.setAttribute('aria-hidden', String(!turned));
      // Turning it gives the pass a small sideways swing too.
      if (H.motionOn()) {
        w += turned ? 0.7 : -0.7;
        go();
      } else settle();
      H.fire(box, 'xz:turn', { turned });
    };
    const anchor = () => {
      const b = box.getBoundingClientRect();
      return { x: b.left + rig.offsetLeft + rig.offsetWidth / 2, y: b.top + rig.offsetTop };
    };

    card.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      const a = anchor();
      const dx = e.clientX - a.x;
      const dy = e.clientY - a.y;
      drag = { id: e.pointerId, a, g: Math.atan2(dx, dy), d: Math.hypot(dx, dy), t0: t, t, s, x: e.clientX, y: e.clientY, at: performance.now(), moved: false };
      card.setPointerCapture?.(e.pointerId);
      box.classList.add('is-dragging');
    });
    card.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) drag.moved = true;
      if (!H.motionOn() || !drag.moved) return;
      const dx = e.clientX - drag.a.x;
      const dy = Math.max(8, e.clientY - drag.a.y);
      drag.t = clamp(drag.t0 - (Math.atan2(dx, dy) - drag.g), -1.25, 1.25);
      // The strap stretches as it is pulled, giving more slowly the further it goes.
      const pull = Math.hypot(dx, dy) - drag.d;
      drag.s = pull > 0 ? 240 * (1 - Math.exp(-pull / 240)) : Math.max(-10, pull);
      go();
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const far = drag.moved || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5;
      const tap = e.type === 'pointerup' && !far && performance.now() - drag.at < 450;
      drag = null;
      box.classList.remove('is-dragging');
      if (tap) turn();
      else if (H.motionOn()) go();
    };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
    box.addEventListener('keydown', (e) => {
      if (e.target !== box) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        turn();
      } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && H.motionOn()) {
        e.preventDefault();
        w += e.key === 'ArrowLeft' ? 2.2 : -2.2;
        go();
      }
    });

    // A small swing the first time it comes into view.
    let swung = false;
    const io = H.watch(box, (seen) => {
      if (!seen || swung) return;
      swung = true;
      setTimeout(() => io?.disconnect());
      if (H.motionOn()) {
        w = 1.3;
        go();
      }
    });
    // A dot trail's burst nearby pushes the pass away from it.
    document.addEventListener('xz:burst', (e) => {
      if (!H.motionOn() || drag || card.contains(e.target)) return;
      const c = card.getBoundingClientRect();
      const dx = c.left + c.width / 2 - e.detail.x;
      const far = Math.hypot(dx, c.top + c.height / 2 - e.detail.y);
      if (far > 700) return;
      w -= Math.sign(dx) * 2.4 * (1 - far / 700);
      go();
    });
    H.onMotion((on) => on || settle());
    box.xzLanyard = { turn, push: (v = 2) => H.motionOn() && ((w += v), go()) };
  }
}
