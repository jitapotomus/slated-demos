'use strict';
// Header shadow, call bar, and the ridge line that draws itself across the four towns.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => { hdr.classList.toggle('solid', scrollY > 10); if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7); }, {passive: true});
const map = document.querySelector('.map');
if (map) {
  if (reduce || !('IntersectionObserver' in window)) map.classList.add('on');
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { map.classList.add('on'); io.disconnect(); } }), {threshold: .35}); io.observe(map); }
}
