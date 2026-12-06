'use strict';
// Header shade, call bar, and the eleven growth rings that draw around the log when it scrolls into view.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const log = document.querySelector('[data-rings]');
if (log && !reduce && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { requestAnimationFrame(() => log.classList.add('on')); io.disconnect(); }
  }), {threshold: .3});
  io.observe(log.parentElement);
}
