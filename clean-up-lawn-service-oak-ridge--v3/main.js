'use strict';
// Header shade, phone call bar, stripes preselect the form, and the stripes get "mowed" when they scroll in.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const svc = document.getElementById('svc');
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
const stripes = document.querySelector('.stripes');
if (stripes) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) stripes.classList.add('mowed');
  else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { stripes.classList.add('mowed'); o.disconnect(); } }, {threshold: .25}).observe(stripes);
}
