'use strict';
// Header shade, call bar, Sasquatch footprints that walk down the page edge (wide screens) as you scroll
// toward the request form, and the list tiles preselect the form.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
const trail = document.querySelector('.trail'), hero = document.querySelector('.hero'), req = document.getElementById('request');
let prints = [];
function layTrail() {
  trail.textContent = ''; prints = [];
  if (innerWidth < 1280) return;
  const y0 = hero.offsetTop + hero.offsetHeight - 40, y1 = req.offsetTop + 120, step = 120;
  const x = (innerWidth + Math.min(innerWidth, 1200)) / 2 + 10;
  for (let y = y0, i = 0; y < y1; y += step, i++) {
    const im = document.createElement('img');
    im.src = 'print.svg'; im.alt = ''; im.className = 'print';
    im.style.top = y + 'px'; im.style.left = (x + (i % 2 ? 34 : 0)) + 'px';
    im.style.setProperty('--r', (i % 2 ? 188 : 172) + 'deg');
    trail.appendChild(im); prints.push(im);
  }
}
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const edge = scrollY + innerHeight * .75;
  prints.forEach(p => p.classList.toggle('on', reduce || p.offsetTop < edge));
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', () => { layTrail(); onScroll(); });
addEventListener('load', () => { layTrail(); onScroll(); });
layTrail(); onScroll();
const svc = document.getElementById('svc');
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
