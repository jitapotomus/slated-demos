'use strict';
// Header line, call bar, the key turning + door opening once, and service links that preset the form.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const entry = document.querySelector('.entry');
requestAnimationFrame(() => requestAnimationFrame(() => entry.classList.add('open')));
const svc = document.getElementById('svc');
document.querySelectorAll('[data-v]').forEach(a => a.addEventListener('click', () => { svc.value = a.dataset.v; }));
