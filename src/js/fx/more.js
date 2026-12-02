// Buttons, fields, text and backgrounds:
//   data-xz-hold: a button that acts only after it is held (pointer, Enter or Space) for its time in ms (1200).
//     Fires xz:hold, then a normal click. Its words say "Hold to …" so people know.
//   data-xz-hints="Fees|Bus routes|Timetable": an input's placeholder types out each hint in turn while it is empty.
//   data-xz-voice="#field": a microphone button that writes what is said into the field, where the browser can
//     listen. Hidden where it cannot. Event: xz:voice { text }.
//   data-xz-weight: letters grow heavier near the pointer (with a variable font).
//   data-xz-countup: a number counts up to the value written in it when it comes on screen.
//   data-xz-canvasbg="waves | lines | dots": a moving background drawn behind the box's content; --xz-bg-pace sets its speed.
import { $$, ready, clamp, finePointer } from '../shared.js';

export function initMore(root, H) {
  for (const btn of $$('[data-xz-hold]', root)) {
    if (ready(btn, 'Hold')) continue;
    const time = parseInt(btn.getAttribute('data-xz-hold'), 10) || 1200;
    btn.style.setProperty('--_time', `${time}ms`);
    let timer = 0;
    let passed = false;
    let via = '';
    const start = (how) => {
      if (btn.disabled || timer) return;
      via = how;
      btn.classList.add('is-holding');
      timer = setTimeout(() => {
        timer = 0;
        passed = true;
        btn.classList.remove('is-holding');
        btn.classList.add('is-done');
        H.fire(btn, 'xz:hold', {});
        btn.click();
        setTimeout(() => btn.classList.remove('is-done'), 700);
      }, time);
    };
    // A hold started by the pointer ends with the pointer; one started by a key ends with the key.
    const stop = (how) => {
      if (how && how !== via) return;
      clearTimeout(timer);
      timer = 0;
      btn.classList.remove('is-holding');
    };
    btn.addEventListener('pointerdown', (e) => e.button === 0 && start('pointer'));
    for (const t of ['pointerup', 'pointerleave', 'pointercancel']) btn.addEventListener(t, () => stop('pointer'));
    btn.addEventListener('blur', () => stop());
    btn.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
        e.preventDefault();
        start('key');
      }
    });
    btn.addEventListener('keyup', (e) => (e.key === 'Enter' || e.key === ' ') && stop('key'));
    // Only the click that follows a full hold gets through.
    btn.addEventListener('click', (e) => {
      if (passed) {
        passed = false;
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
  }

  for (const input of $$('[data-xz-hints]', root)) {
    if (ready(input, 'Hints')) continue;
    const hints = input.getAttribute('data-xz-hints').split('|').map((h) => h.trim()).filter(Boolean);
    const base = input.getAttribute('placeholder') || '';
    if (!hints.length || !H.motionOn()) continue;
    let n = 0;
    let i = 0;
    let typing = true;
    let on = false;
    const tick = () => {
      if (!on || input.value || document.activeElement === input || !H.motionOn()) {
        input.setAttribute('placeholder', base || hints[0]);
        return setTimeout(tick, 1200);
      }
      const word = hints[n % hints.length];
      i += typing ? 1 : -1;
      input.setAttribute('placeholder', `${base}${word.slice(0, i)}`);
      let wait = typing ? 70 : 30;
      if (typing && i >= word.length) (typing = false), (wait = 1600);
      else if (!typing && i <= 0) (typing = true), (n += 1), (wait = 300);
      setTimeout(tick, wait);
    };
    H.watch(input, (v) => (on = v));
    tick();
  }

  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  for (const btn of $$('[data-xz-voice]', root)) {
    if (ready(btn, 'Voice')) continue;
    const field = document.querySelector(btn.getAttribute('data-xz-voice'));
    const wrap = btn.closest('.xz-voice') || btn.parentElement;
    if (!Speech || !field) {
      btn.hidden = true;
      continue;
    }
    if (!wrap.querySelector('.xz-voice__wave')) {
      const wave = document.createElement('span');
      wave.className = 'xz-voice__wave';
      wave.setAttribute('aria-hidden', 'true');
      wave.innerHTML = '<i></i><i></i><i></i><i></i><i></i>';
      btn.after(wave);
    }
    let rec = null;
    btn.setAttribute('aria-pressed', 'false');
    const end = () => {
      wrap.classList.remove('is-listening');
      btn.setAttribute('aria-pressed', 'false');
      rec = null;
    };
    btn.addEventListener('click', () => {
      if (rec) return rec.stop();
      rec = new Speech();
      rec.lang = btn.getAttribute('lang') || document.documentElement.lang || 'en-IN';
      rec.interimResults = true;
      rec.onresult = (e) => {
        const text = [...e.results].map((r) => r[0].transcript).join('');
        field.value = text;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        if (e.results[e.results.length - 1].isFinal) H.fire(btn, 'xz:voice', { text });
      };
      rec.onend = end;
      rec.onerror = end;
      wrap.classList.add('is-listening');
      btn.setAttribute('aria-pressed', 'true');
      rec.start();
    });
  }

  for (const el of $$('[data-xz-weight]', root)) {
    if (ready(el, 'Weight')) continue;
    const text = el.textContent;
    el.setAttribute('aria-label', text.trim());
    el.innerHTML = [...text].map((c) => `<span class="xz-weight__unit" aria-hidden="true">${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join('');
    const units = $$('.xz-weight__unit', el);
    const [lo, hi] = (el.getAttribute('data-xz-weight') || '300 700').split(/\s+/).map(Number);
    units.forEach((u) => u.style.setProperty('--_w', lo || 300));
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !finePointer() || !H.motionOn()) return;
      const reach = parseFloat(getComputedStyle(el).fontSize) * 3;
      for (const u of units) {
        const b = u.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
        u.style.setProperty('--_w', Math.round((lo || 300) + ((hi || 700) - (lo || 300)) * clamp(1 - d / reach)));
      }
    });
    el.addEventListener('pointerleave', () => units.forEach((u) => u.style.setProperty('--_w', lo || 300)));
  }

  for (const el of $$('[data-xz-countup]', root)) {
    if (ready(el, 'CountUp')) continue;
    const text = el.textContent.trim();
    const m = /-?[\d,]*\.?\d+/.exec(text);
    if (!m) continue;
    const target = parseFloat(m[0].replace(/,/g, ''));
    const places = (m[0].split('.')[1] || '').length;
    // Indian grouping (12,50,000), and none when the number was written without commas, such as a year.
    const fmt = (v) => text.slice(0, m.index) + v.toLocaleString('en-IN', { minimumFractionDigits: places, maximumFractionDigits: places, useGrouping: m[0].includes(',') }) + text.slice(m.index + m[0].length);
    const shown = Object.assign(document.createElement('span'), { className: 'xz-countup__shown' });
    shown.setAttribute('aria-hidden', 'true');
    const said = Object.assign(document.createElement('span'), { className: 'xz-sr-only', textContent: text });
    el.textContent = '';
    el.append(shown, said);
    shown.textContent = fmt(H.motionOn() ? 0 : target);
    const time = parseInt(el.getAttribute('data-xz-countup'), 10) || 1400;
    let done = false;
    const io = H.watch(el, (v) => {
      if (!v || done) return;
      done = true;
      io?.disconnect();
      if (!H.motionOn()) return (shown.textContent = fmt(target));
      const t0 = performance.now();
      const step = (t) => {
        const p = clamp((t - t0) / time);
        shown.textContent = fmt(target * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  for (const box of $$('[data-xz-canvasbg]', root)) {
    if (ready(box, 'CanvasBg')) continue;
    const kind = box.getAttribute('data-xz-canvasbg') || 'waves';
    box.classList.add('xz-canvasbg');
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    box.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let ink = '#888';
    let glow = '#f60';
    let pace = 1;
    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cs = getComputedStyle(box);
      ink = cs.color;
      glow = cs.getPropertyValue('--xz-accent-2').trim() || glow;
      pace = parseFloat(cs.getPropertyValue('--xz-bg-pace')) || 1;
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const s = t / 1000 / pace;
      if (kind === 'dots') {
        const gap = 22;
        for (let x = gap / 2; x < w; x += gap)
          for (let y = gap / 2; y < h; y += gap) {
            const z = Math.sin(x * 0.02 + s) * Math.cos(y * 0.025 + s * 0.8);
            ctx.globalAlpha = 0.15 + 0.35 * (z + 1) / 2;
            ctx.fillStyle = z > 0.6 ? glow : ink;
            ctx.beginPath();
            ctx.arc(x, y + z * 4, 1 + (z + 1) * 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
      } else {
        const lines = kind === 'lines' ? 18 : 6;
        for (let i = 0; i < lines; i++) {
          const k = i / lines;
          ctx.globalAlpha = kind === 'lines' ? 0.18 + 0.25 * k : 0.25 + 0.4 * k;
          ctx.strokeStyle = i === lines - 1 ? glow : ink;
          ctx.lineWidth = kind === 'lines' ? 1 : 1.5;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 8) {
            const y = kind === 'lines'
              ? h * (0.1 + 0.8 * k) + Math.sin(x * 0.006 + s * 0.6 + i * 0.4) * 30 * Math.sin(s * 0.3 + i)
              : h * (0.3 + 0.08 * i) + Math.sin(x * (0.005 + k * 0.004) + s * (0.5 + k) + i) * h * 0.16 * (1 - k * 0.4);
            x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };
    let on = false;
    let frame = 0;
    const loop = (t) => {
      frame = 0;
      draw(t);
      if (on && H.motionOn()) frame = requestAnimationFrame(loop);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    H.watch(box, (v) => {
      on = v;
      if (v) (size(), run());
    });
    H.onMotion(run);
    new ResizeObserver(() => (size(), draw(performance.now()))).observe(box);
    // A theme switch on the page, or on the part of the page around the box, changes its colours.
    const themed = new MutationObserver(() => (size(), draw(performance.now())));
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (box.parentElement?.closest('[data-theme]')) themed.observe(box.parentElement.closest('[data-theme]'), { attributes: true, attributeFilter: ['data-theme'] });
  }
}
