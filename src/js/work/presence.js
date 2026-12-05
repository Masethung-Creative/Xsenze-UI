// Presence: <div class="xz-presence" data-xz-presence data-max="4">, who is here now.
// Inside: a row of avatars (.xz-presence__faces) and the words (.xz-presence__text). Each avatar may carry
// data-name and data-state ("active", "idle" or "typing"). Past data-max, the rest fold into "+3". The words say
// "Kavya and 2 others are here" (or "Kavya is typing"). With the script, el.xzPresence.set(people) redraws it
// from [{ id, name, initials?, avatar?, state? }], fading people in and out; el.xzPresence.join(p), .leave(id).
// Without the script, write the faces and words yourself; the CSS draws the live dots and the overlap.
import { $, $$, ready, esc, fire } from '../shared.js';

const initialsOf = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();

export function initPresence(root) {
  for (const box of $$('[data-xz-presence]', root)) {
    if (ready(box, 'Presence')) continue;
    box.classList.add('xz-presence');
    const faces = $('.xz-presence__faces', box) || box;
    const words = $('.xz-presence__text', box);
    const max = Number(box.getAttribute('data-max')) || 4;
    const me = box.getAttribute('data-me') || '';
    for (const a of $$('.xz-avatar[data-name]', faces)) if (!a.hasAttribute('data-id')) a.setAttribute('data-id', a.getAttribute('data-name'));
    let people = $$('.xz-avatar[data-name]', faces).map((a) => ({ id: a.getAttribute('data-id') || a.getAttribute('data-name'), name: a.getAttribute('data-name'), initials: a.textContent.trim(), avatar: $('img', a)?.src || '', state: a.getAttribute('data-state') || 'active' }));

    const sentence = () => {
      const others = people.filter((p) => p.id !== me);
      const typing = others.filter((p) => p.state === 'typing');
      if (typing.length === 1) return `${typing[0].name} is typing`;
      if (typing.length > 1) return `${typing.length} people are typing`;
      if (!others.length) return 'Only you are here';
      if (others.length === 1) return `${others[0].name} is here`;
      if (others.length === 2) return `${others[0].name} and ${others[1].name} are here`;
      return `${others[0].name.split(' ')[0]} and ${others.length - 1} others are here`;
    };

    const draw = () => {
      const keep = new Map($$('.xz-avatar[data-id]', faces).map((a) => [a.getAttribute('data-id'), a]));
      const show = people.slice(0, people.length > max ? max - 1 : max);
      const frag = document.createDocumentFragment();
      for (const p of show) {
        let a = keep.get(p.id);
        if (!a) {
          a = document.createElement('span');
          a.className = 'xz-avatar xz-avatar--sm xz-avatar--round is-joining';
          a.setAttribute('data-id', p.id);
          a.innerHTML = p.avatar ? `<img src="${esc(p.avatar)}" alt="">` : esc(p.initials || initialsOf(p.name));
          a.addEventListener('animationend', () => a.classList.remove('is-joining'), { once: true });
        }
        keep.delete(p.id);
        a.setAttribute('data-name', p.name);
        a.setAttribute('data-state', p.state || 'active');
        a.title = `${p.name}${p.state === 'idle' ? ', away' : p.state === 'typing' ? ', typing' : ''}`;
        a.setAttribute('aria-hidden', 'true');
        frag.append(a);
      }
      for (const a of keep.values()) a.remove();
      $('.xz-presence__more', faces)?.remove();
      faces.replaceChildren(frag);
      if (people.length > max) {
        const more = document.createElement('span');
        more.className = 'xz-avatar xz-avatar--sm xz-avatar--round xz-presence__more';
        more.textContent = `+${people.length - (max - 1)}`;
        more.title = people.slice(max - 1).map((p) => p.name).join(', ');
        more.setAttribute('aria-hidden', 'true');
        faces.append(more);
      }
      const text = sentence();
      if (words) words.textContent = text;
      box.setAttribute('aria-label', `${text}: ${people.map((p) => p.name).join(', ')}`);
      box.classList.toggle('is-typing', people.some((p) => p.state === 'typing' && p.id !== me));
    };

    box.setAttribute('role', 'group');
    box.xzPresence = {
      set(list) {
        people = (list || []).map((p) => ({ ...p, id: p.id || p.name }));
        draw();
        fire(box, 'xz:presence', { people });
      },
      join(p) {
        this.set([...people.filter((x) => x.id !== (p.id || p.name)), p]);
      },
      leave(id) {
        this.set(people.filter((p) => p.id !== id));
      },
      get people() {
        return people;
      },
    };
    if (people.length) draw();
  }
}
