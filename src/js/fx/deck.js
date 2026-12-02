// Deck: cards in a pile (data-xz-deck). A click on the pile, Enter, Space or the right arrow sends the top card to the
// back; the left arrow brings the last one to the top. Each card's place is --d (0 is the top), and the cards below the
// top are hidden from screen readers. Event: xz:deck { index }. Instant with less motion.
import { $$, ready, dirKey } from '../shared.js';

export function initDecks(root, H) {
  for (const deck of $$('[data-xz-deck]', root)) {
    if (ready(deck, 'Deck')) continue;
    const cards = [...deck.children];
    if (cards.length < 2) continue;
    deck.classList.add('xz-deck');
    if (!deck.hasAttribute('tabindex')) deck.tabIndex = 0;
    if (!deck.getAttribute('role')) deck.setAttribute('role', 'group');
    if (!deck.hasAttribute('aria-roledescription')) deck.setAttribute('aria-roledescription', 'pile of cards');
    const say = Object.assign(document.createElement('span'), { className: 'xz-sr-only' });
    say.setAttribute('role', 'status');
    deck.after(say);
    let order = cards.slice();
    const lay = () =>
      order.forEach((c, d) => {
        c.style.setProperty('--d', d);
        c.dataset.d = d;
        c.setAttribute('aria-hidden', String(d > 0));
        if (d > 0) c.setAttribute('inert', '');
        else c.removeAttribute('inert');
      });
    const turn = (back) => {
      if (back) order.unshift(order.pop());
      else {
        const top = order[0];
        if (H.motionOn()) {
          top.classList.add('is-leaving');
          setTimeout(() => top.classList.remove('is-leaving'), 300);
        }
        order.push(order.shift());
      }
      lay();
      const index = cards.indexOf(order[0]);
      say.textContent = `Card ${index + 1} of ${cards.length}`;
      H.fire(deck, 'xz:deck', { index });
    };
    deck.addEventListener('click', (e) => {
      if (!e.target.closest('a, button, input, select, textarea')) turn(false);
    });
    deck.addEventListener('keydown', (e) => {
      if (e.target !== deck) return;
      const d = dirKey(e, deck);
      if (e.key === 'Enter' || e.key === ' ' || d === 'next') turn(false);
      else if (d === 'prev') turn(true);
      else return;
      e.preventDefault();
    });
    lay();
  }
}
