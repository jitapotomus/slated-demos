'use strict';
// Header shade, phone call bar, the two halves preselect the form. (The peeling tape is CSS only.)
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const svc = document.getElementById('svc');
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
