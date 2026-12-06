'use strict';
// Header shade, call bar, and the breaker panel: flipping a breaker lights the bulb and sets the form's job type.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const band = document.getElementById('panel'), say = document.querySelector('[data-say]'), svc = document.getElementById('svc');
const brks = [...document.querySelectorAll('.brk')];
brks.forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true';
  brks.forEach(x => x.setAttribute('aria-pressed', String(on && x === b)));
  band.classList.toggle('lit', on);
  say.textContent = on ? `${b.dataset.v}: noted. It's set in the form below.` : 'Nothing picked yet.';
  if (on && svc) svc.value = b.dataset.v;
}));
