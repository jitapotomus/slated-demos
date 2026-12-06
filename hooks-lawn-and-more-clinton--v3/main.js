'use strict';
// Header shadow, call bar after the hero, and the dump truck that drives the dirt road as you scroll.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
const road = document.querySelector('.road'), rig = road && road.querySelector('.rig');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * 0.7);
  if (rig && !reduce) {
    const r = road.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    rig.style.setProperty('--x', (p * 100).toFixed(2));
  }
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
