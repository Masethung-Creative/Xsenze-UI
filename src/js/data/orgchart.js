// Org chart: <ul class="xz-org" data-xz-org> with one <li> per person and a nested <ul> for the people who report to
// them. The stylesheet draws the tree with its lines; on phones it becomes an indented list. The script adds a button
// to each card with reports, to fold them away ("4 reports"), and remembers nothing: data-collapsed on an <li> starts
// it folded. Without the script it is a nested list, fully open. Event `xz:toggle`.
import { $$, ready, fire } from '../shared.js';

export function initOrgs(root, helpers) {
  for (const org of $$('[data-xz-org]', root)) {
    if (ready(org, 'Org')) continue;
    org.classList.add('xz-org');
    for (const li of $$('li', org)) {
      const sub = li.querySelector(':scope > ul');
      const card = li.querySelector(':scope > .xz-org__card');
      if (!sub || !card) continue;
      const n = sub.querySelectorAll(':scope > li').length;
      const all = sub.querySelectorAll('li').length;
      sub.id ||= helpers.nextId('org');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'xz-org__toggle';
      b.setAttribute('aria-controls', sub.id);
      const name = card.querySelector('strong, h3, h4')?.textContent.trim() || 'this person';
      const set = (open) => {
        sub.hidden = !open;
        li.classList.toggle('is-collapsed', !open);
        b.setAttribute('aria-expanded', String(open));
        b.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} the ${all} ${all === 1 ? 'person' : 'people'} under ${name}`);
      };
      b.innerHTML = `<span>${n}</span>${helpers.icon('chevron-down', { size: 'xs' })}`;
      b.addEventListener('click', () => {
        set(sub.hidden);
        fire(li, 'xz:toggle', { open: !sub.hidden });
      });
      card.append(b);
      set(!li.hasAttribute('data-collapsed'));
    }
  }
}
