// Phone gestures in the apps file:
//   data-xz-swipe on a list row: drag the row sideways to show its actions (.xz-swipe__actions[data-side="start|end"]).
//     Let go past half the actions and they stay open; a long swipe runs the action marked data-xz-swipe-full.
//     Tabbing to an action opens its side, so keyboards and screen readers reach every action without the gesture.
//     Event: xz:swipe { side } when a side opens (side is '' when the row closes). Without the script the actions
//     are plain buttons at the end of the row.
//   data-xz-pull on a box that scrolls (or on the page's main box): pull down from the top to refresh. The box fires
//     xz:refresh { waitUntil(promise) }; the spinner stays until the promises settle. A button with
//     data-xz-pull-refresh inside the box does the same without the gesture, and el.xzPull.refresh() from a script.
import { $$, ready } from '../shared.js';

let openRow = null;
let watching = false;

export function initTouch(root, H) {
  const slow = () => (H.motionOn() ? '' : 'none');

  for (const row of $$('[data-xz-swipe]', root)) {
    if (ready(row, 'Swipe')) continue;
    row.classList.add('xz-swipe', 'is-live');
    const side = (name) => row.querySelector(`.xz-swipe__actions[data-side="${name}"]`);
    let x = 0; // logical: above 0 shows the start actions, below 0 the end actions
    let start = null;
    let dragged = false;
    let shown = ''; // the side that is open
    let tidy = 0;
    const width = (name) => side(name)?.offsetWidth || 0;
    // data-xz-swiping names the side being shown; it stays until the row has slid home, so the actions do not vanish early.
    const paint = (lx, animate) => {
      x = lx;
      clearTimeout(tidy);
      row.style.setProperty('--xz-swipe-x', `${H.isRtl(row) ? -lx : lx}px`);
      row.style.setProperty('--xz-swipe-ease', animate ? slow() : 'none');
      if (lx) row.dataset.xzSwiping = lx > 0 ? 'start' : 'end';
      else tidy = setTimeout(() => !x && (row.dataset.xzSwiping = ''), animate && H.motionOn() ? 260 : 0);
    };
    const settle = (name, quiet) => {
      const was = shown;
      shown = name || '';
      paint(name === 'start' ? width('start') : name === 'end' ? -width('end') : 0, true);
      if (name) {
        if (openRow && openRow !== row) openRow.xzSwipe.close();
        openRow = row;
      } else if (openRow === row) openRow = null;
      if (!quiet && was !== shown) H.fire(row, 'xz:swipe', { side: name || '' });
    };
    row.xzSwipe = { open: (name) => settle(name), close: () => settle('') };

    row.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || e.target.closest('.xz-swipe__actions')) return;
      start = { px: e.clientX, py: e.clientY, from: x, id: e.pointerId, on: false };
      dragged = false;
    });
    row.addEventListener('pointermove', (e) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.px;
      const dy = e.clientY - start.py;
      if (!start.on) {
        if (row.closest('.xz-pull.is-pulling')) return void (start = null);
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return void (start = null);
        if (Math.abs(dx) < 8) return;
        start.on = dragged = true;
        row.setPointerCapture(e.pointerId);
        row.classList.add('is-dragging');
      }
      let lx = start.from + (H.isRtl(row) ? -dx : dx);
      const room = lx > 0 ? (side('start') ? row.offsetWidth : 0) : side('end') ? row.offsetWidth : 0;
      // Past the actions (or with none on that side) the row moves more slowly, as if pulled against a spring.
      const stop = lx > 0 ? width('start') : width('end');
      const over = Math.abs(lx) - stop;
      if (!room) lx = Math.sign(lx) * Math.min(24, Math.abs(lx) / 4);
      else if (over > 0 && !row.querySelector(`.xz-swipe__actions[data-side="${lx > 0 ? 'start' : 'end'}"] [data-xz-swipe-full]`)) lx = Math.sign(lx) * (stop + over / 3);
      paint(lx, false);
    });
    const end = (e) => {
      if (!start || e.pointerId !== start.id) return;
      const was = start.on;
      start = null;
      row.classList.remove('is-dragging');
      if (!was) return;
      const name = x > 0 ? 'start' : x < 0 ? 'end' : '';
      const full = name && side(name).querySelector('[data-xz-swipe-full]');
      if (full && Math.abs(x) > row.offsetWidth * 0.6) {
        paint(Math.sign(x) * row.offsetWidth, true);
        setTimeout(() => {
          full.click();
          settle('', true);
        }, H.motionOn() ? 180 : 0);
      } else settle(name && Math.abs(x) > width(name) / 2 ? name : '');
    };
    row.addEventListener('pointerup', end);
    row.addEventListener('pointercancel', end);
    // A drag is not a click on the row's link.
    row.addEventListener(
      'click',
      (e) => {
        if (dragged) {
          dragged = false;
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        if (e.target.closest('.xz-swipe__action')) setTimeout(() => settle(''), 0);
        else if (x) {
          e.preventDefault();
          settle('');
        }
      },
      true,
    );
    // Keyboards: moving focus onto an action opens its side; leaving the row closes it; Escape closes it too.
    row.addEventListener('focusin', (e) => {
      const box = e.target.closest('.xz-swipe__actions');
      if (box) settle(box.dataset.side);
    });
    row.addEventListener('focusout', (e) => !row.contains(e.relatedTarget) && x && settle(''));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && x) {
        e.stopPropagation();
        settle('');
        (row.querySelector('a, button:not(.xz-swipe__action)') || row).focus?.();
      }
    });
  }
  if (!watching) {
    watching = true;
    document.addEventListener('pointerdown', (e) => openRow && !openRow.contains(e.target) && openRow.xzSwipe.close(), true);
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-xz-pull-refresh]');
      const sel = btn?.getAttribute('data-xz-pull-refresh');
      const box = btn && ((sel && document.querySelector(sel)) || btn.closest('[data-xz-pull]'));
      box?.xzPull?.refresh();
    });
  }

  for (const box of $$('[data-xz-pull]', root)) {
    if (ready(box, 'Pull')) continue;
    box.classList.add('xz-pull');
    const bar = document.createElement('div');
    bar.className = 'xz-pull__status';
    bar.innerHTML = `<span class="xz-pull__icon">${H.icon('arrow-down', { size: 'sm' })}</span><span class="xz-pull__text" role="status"></span>`;
    box.prepend(bar);
    const text = bar.lastChild;
    const words = { pull: box.dataset.xzPullText || 'Pull to refresh', let: 'Let go to refresh', busy: 'Refreshing…', done: 'Up to date' };
    const far = 64;
    let pulled = 0;
    let busy = false;
    let from = null;
    const show = (d, animate) => {
      pulled = d;
      box.style.setProperty('--xz-pull', `${d}px`);
      box.style.setProperty('--xz-pull-ease', animate ? slow() : 'none');
      box.classList.toggle('is-ready', d >= far && !busy);
      if (!busy && d) text.textContent = d >= far ? words.let : words.pull;
    };
    const top = () => (box.scrollHeight > box.clientHeight && getComputedStyle(box).overflowY !== 'visible' ? box.scrollTop <= 0 : (document.scrollingElement?.scrollTop || 0) <= 0);
    const refresh = async () => {
      if (busy) return;
      busy = true;
      box.classList.remove('is-ready');
      box.classList.add('is-busy');
      box.setAttribute('aria-busy', 'true');
      text.textContent = words.busy;
      show(far, true);
      const waits = [];
      H.fire(box, 'xz:refresh', { waitUntil: (p) => waits.push(p) });
      await Promise.allSettled([...waits, new Promise((r) => setTimeout(r, waits.length ? 400 : 900))]);
      busy = false;
      box.classList.remove('is-busy');
      box.removeAttribute('aria-busy');
      text.textContent = words.done;
      show(0, true);
    };
    box.xzPull = { refresh };
    const begin = (y) => {
      from = !busy && top() ? y : null;
    };
    const move = (y, e) => {
      if (from === null || box.querySelector('.xz-swipe.is-dragging')) return;
      const dy = y - from;
      if (dy <= 0) return pulled && show(0, false);
      if (!top()) return void (from = null);
      if (e.cancelable) e.preventDefault();
      box.classList.add('is-pulling');
      show(Math.min(far * 1.6, dy * 0.5), false);
    };
    const stop = () => {
      if (from === null) return;
      from = null;
      box.classList.remove('is-pulling');
      if (pulled >= far) refresh();
      else if (pulled) show(0, true);
    };
    box.addEventListener('touchstart', (e) => e.touches.length === 1 && begin(e.touches[0].clientY), { passive: true });
    box.addEventListener('touchmove', (e) => move(e.touches[0].clientY, e), { passive: false });
    box.addEventListener('touchend', stop);
    box.addEventListener('touchcancel', stop);
    // A mouse can pull too, so the gesture can be tried on a computer.
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a, button, input, select, textarea, label')) return;
      begin(e.clientY);
      const up = () => {
        removeEventListener('pointermove', mm);
        stop();
      };
      const mm = (ev) => move(ev.clientY, ev);
      addEventListener('pointermove', mm);
      addEventListener('pointerup', up, { once: true });
    });
  }
}
