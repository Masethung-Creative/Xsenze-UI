// Sign-up: <form class="xz-signup" data-xz-signup action="/subscribe" method="post"> with an email field, a button,
// small print, a hidden .xz-signup__done message and a hidden .xz-signup__error line.
// On send it fires a cancelable `xz:signup` with { email, data }. Cancel it to send the form yourself and call
// form.xzSignup.done() or .fail(message). Otherwise the form posts to its action in the background; with no action,
// it just shows the thank-you message. Without the script it is a normal form that posts to its action.
import { $$, ready, fire } from '../shared.js';

const FAIL = 'Could not sign you up. Check the address and try again.';

export function initSignups(root) {
  for (const form of $$('[data-xz-signup]', root)) {
    if (ready(form, 'Signup')) continue;
    form.classList.add('xz-signup');
    const field = form.querySelector('input[type="email"]') || form.querySelector('input');
    const button = form.querySelector('[type="submit"], button:not([type])');
    const done = form.querySelector('.xz-signup__done');
    let error = form.querySelector('.xz-signup__error');
    if (!error) {
      error = document.createElement('p');
      error.className = 'xz-signup__error xz-error';
      error.hidden = true;
      if (done) done.before(error);
      else form.append(error);
    }
    error.id ||= `${form.id || field?.id || 'xz-signup'}-error`;
    error.setAttribute('role', 'alert');

    const busy = (on) => {
      form.classList.toggle('is-busy', on);
      button?.classList.toggle('is-loading', on);
      button?.setAttribute('aria-disabled', String(on));
    };
    const api = {
      done() {
        busy(false);
        error.hidden = true;
        field?.removeAttribute('aria-invalid');
        form.classList.add('is-done');
        if (done) {
          done.hidden = false;
          done.setAttribute('tabindex', '-1');
          done.focus();
        }
        fire(form, 'xz:signed-up', { email: field?.value || '' });
      },
      fail(message = FAIL) {
        busy(false);
        error.textContent = message;
        error.hidden = false;
        if (field) {
          field.setAttribute('aria-invalid', 'true');
          field.setAttribute('aria-describedby', [field.getAttribute('aria-describedby'), error.id].filter((v, i, a) => v && a.indexOf(v) === i).join(' '));
          field.focus();
        }
      },
      reset() {
        form.classList.remove('is-done');
        if (done) done.hidden = true;
        error.hidden = true;
        form.reset();
      },
    };
    form.xzSignup = api;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (form.classList.contains('is-busy')) return;
      const data = new FormData(form);
      busy(true);
      const go = fire(form, 'xz:signup', { email: field?.value || '', data }, true);
      if (!go) return;
      const action = form.getAttribute('action');
      if (!action) return api.done();
      fetch(action, { method: (form.getAttribute('method') || 'post').toUpperCase(), body: data, headers: { Accept: 'application/json' } })
        .then((r) => (r.ok ? api.done() : api.fail()))
        .catch(() => api.fail());
    });
  }
}
