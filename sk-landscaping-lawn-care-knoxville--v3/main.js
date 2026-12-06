'use strict';
// Header shade, call bar, and the yard plan: each service chip toggles its layer on the drawing; picks go into the request.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const plan = document.querySelector('[data-plan]'), out = document.querySelector('[data-picked]');
const msg = document.getElementById('msg'), svc = document.getElementById('svc');
const chips = [...document.querySelectorAll('.chips button')];
const TAG = /^Services: [^\n]*\n?/;
function sync(write, last) {
  const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true');
  chips.forEach(c => plan.classList.toggle(c.dataset.k, c.getAttribute('aria-pressed') === 'true'));
  const names = on.map(c => c.dataset.v);
  out.textContent = names.length ? 'Picked: ' + names.join(', ') : 'Nothing picked yet.';
  if (!write) return;
  if (msg) msg.value = (names.length ? `Services: ${names.join(', ')}\n` : '') + msg.value.replace(TAG, '');
  if (svc && last && last.getAttribute('aria-pressed') === 'true') svc.value = last.dataset.v;
}
chips.forEach(c => c.addEventListener('click', () => {
  c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
  sync(true, c);
}));
sync(false);
