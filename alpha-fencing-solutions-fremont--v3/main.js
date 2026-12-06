'use strict';
// Header shade, call bar, and the fence band: boards in the logo's style rise one by one when the band comes into view.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => { hdr.classList.toggle('solid', scrollY > 10); if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7); }, {passive: true});
const g = document.getElementById('boards'), band = document.querySelector('.build');
if (g) {
  const NS = 'http://www.w3.org/2000/svg', W = 46, GAP = 14, n = Math.ceil(1440 / (W + GAP)) + 1;
  const el = (tag, a) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); return e; };
  for (let i = 0; i < n; i++) {
    const tall = i % 6 === 2 || i % 6 === 3, h = tall ? 200 : 160, b = el('rect', {x: i * (W + GAP), y: 220 - h, width: W, height: h, class: 'board'});
    b.style.transitionDelay = (i * 0.035) + 's'; g.append(b);
  }
  g.append(el('rect', {x: 0, y: 150, width: 1440, height: 16, class: 'rail'}));
  for (let i = 0; i < n; i++) g.append(el('circle', {cx: i * (W + GAP) + W / 2, cy: 158, r: 3.2, class: 'nail'}));
  if (reduce || !('IntersectionObserver' in window)) band.classList.add('up');
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { band.classList.add('up'); io.disconnect(); } }), {threshold: .3}); io.observe(band); }
}
