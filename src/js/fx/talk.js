// Voice note: a round photo of the speaker that plays a short recording, with a ring that fills as it plays and the
// time beside it. The button names what it plays and says whether it is playing. Uses the page's own <audio>.
import { $$, ready } from '../shared.js';

const clock = (s) => {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

export function initTalks(root) {
  for (const box of $$('[data-xz-talk]', root)) {
    if (ready(box, 'Talk')) continue;
    const audio = box.querySelector('audio');
    const btn = box.querySelector('.xz-talk__face');
    const time = box.querySelector('.xz-talk__time');
    if (!audio || !btn) continue;
    box.classList.add('xz-talk');
    audio.controls = false;
    const name = btn.getAttribute('aria-label') || 'Play';
    const show = () => {
      const playing = !audio.paused && !audio.ended;
      box.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-pressed', String(playing));
      btn.setAttribute('aria-label', name);
      const share = audio.duration ? audio.currentTime / audio.duration : 0;
      box.style.setProperty('--xz-talk-progress', `${(share * 100).toFixed(2)}%`);
      if (time) time.textContent = `${clock(audio.currentTime)} / ${clock(audio.duration)}`;
    };
    btn.addEventListener('click', () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
    for (const type of ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'durationchange']) audio.addEventListener(type, show);
    show();
  }
}
