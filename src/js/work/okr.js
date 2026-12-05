// Goals with key results: <section class="xz-okr" data-xz-okr>, one goal and its results (.xz-okr__kr).
// Each result says where it started, where it should get to and where it is now: data-start, data-target, data-value
// (data-format="inr", "percent" for values written as 0 to 100, or "number", and data-unit for words such as "stores"). The script fills each
// result's bar and words ("38 of 50 stores"), works out the goal's score as the mean of its results, and colours it:
// 70% and over on track, 40% and over at risk, below that behind. A number field in a result (.xz-okr__input) is a
// check-in: typing a new value moves the bar and the score at once, and fires `xz:checkin` with { result, value, pct }.
// Results that should go down (fewer returns, less waiting) just start higher than their target.
// Without the script, the bars and words written in the page stay. API: el.xzOkr.score().
import { $, $$, ready, fire, clamp } from '../shared.js';
import { number, inrCompact } from '../format.js';

const show = (v, fmt, unit) => {
  if (fmt === 'inr') return inrCompact(v);
  if (fmt === 'percent') return `${number(v)}%`;
  return `${number(v)}${unit ? ` ${unit}` : ''}`;
};

export function initOkrs(root) {
  for (const goal of $$('[data-xz-okr]', root)) {
    if (ready(goal, 'Okr')) continue;
    goal.classList.add('xz-okr');
    const results = $$('.xz-okr__kr', goal);
    const scoreEl = $('.xz-okr__score', goal);

    const paint = (kr) => {
      const start = Number(kr.getAttribute('data-start')) || 0;
      const target = Number(kr.getAttribute('data-target'));
      const input = $('.xz-okr__input', kr);
      const value = input && input.value !== '' ? Number(input.value) : Number(kr.getAttribute('data-value')) || 0;
      const fmt = kr.getAttribute('data-format') || 'number';
      const unit = kr.getAttribute('data-unit') || '';
      const pct = target === start ? 1 : clamp((value - start) / (target - start));
      kr.style.setProperty('--xz-progress', `${Math.round(pct * 100)}%`);
      kr.setAttribute('data-tone', pct >= 0.7 ? 'success' : pct >= 0.4 ? 'warning' : 'danger');
      const bar = $('.xz-progress', kr);
      if (bar) {
        bar.setAttribute('role', 'progressbar');
        bar.setAttribute('aria-valuemin', '0');
        bar.setAttribute('aria-valuemax', '100');
        bar.setAttribute('aria-valuenow', String(Math.round(pct * 100)));
        bar.setAttribute('aria-label', $('.xz-okr__name', kr)?.textContent.trim() || 'Key result');
        bar.style.setProperty('--xz-progress', `${Math.round(pct * 100)}%`);
      }
      const words = $('.xz-okr__value', kr);
      // Up: '38 of 50 stores'. Down (fewer minutes, less waste): '6 minutes, aiming for 4'.
      if (words) words.textContent = target >= start ? `${show(value, fmt, '')} of ${show(target, fmt, unit)}` : `${show(value, fmt, unit)}, aiming for ${show(target, fmt, '')}`;
      kr.xzPct = pct;
      return pct;
    };

    const score = () => {
      const pcts = results.map(paint);
      const s = pcts.length ? pcts.reduce((a, b) => a + b, 0) / pcts.length : 0;
      const tone = s >= 0.7 ? 'success' : s >= 0.4 ? 'warning' : 'danger';
      goal.setAttribute('data-tone', tone);
      goal.style.setProperty('--xz-score', `${Math.round(s * 100)}%`);
      if (scoreEl) {
        scoreEl.textContent = `${Math.round(s * 100)}%`;
        scoreEl.setAttribute('aria-label', `Score ${Math.round(s * 100)}%, ${tone === 'success' ? 'on track' : tone === 'warning' ? 'at risk' : 'behind'}`);
      }
      const state = $('.xz-okr__state', goal);
      if (state) state.textContent = tone === 'success' ? 'On track' : tone === 'warning' ? 'At risk' : 'Behind';
      return s;
    };

    goal.addEventListener('input', (e) => {
      const kr = e.target.closest('.xz-okr__kr');
      if (!kr || !e.target.matches('.xz-okr__input')) return;
      score();
      fire(goal, 'xz:checkin', { result: kr, value: Number(e.target.value), pct: kr.xzPct });
    });
    score();
    goal.xzOkr = { score };
  }
}
