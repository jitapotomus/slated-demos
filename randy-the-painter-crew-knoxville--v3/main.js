'use strict';
// Header shade, call bar, the paint-chip deck deals itself out when it scrolls into view, chips preselect the form.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const fan = document.querySelector('[data-fan]');
if (fan && !reduce && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { requestAnimationFrame(() => fan.classList.add('open')); io.disconnect(); }
  }), {threshold: .35});
  io.observe(fan.parentElement);
}
const svc = document.getElementById('svc');
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
