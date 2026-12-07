'use strict';
// Pour ripple on every press, call bar, and the slab that goes in as you scroll: forms, woven rebar, pour, screed + broom.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.querySelector('.callbar');

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.f button,.hdr-call,.callbar');
  if (!el || still) return;
  const r = el.getBoundingClientRect(), d = document.createElement('i');
  d.className = 'pour'; d.style.left = (e.clientX - r.left) + 'px'; d.style.top = (e.clientY - r.top) + 'px';
  el.appendChild(d); setTimeout(() => d.remove(), 650);
});

const sec = document.getElementById('slab'), svg = document.getElementById('slabsvg');
const pourR = document.getElementById('pourR'), smoothR = document.getElementById('smoothR'), screed = document.getElementById('screed');
const steps = [...document.querySelectorAll('#steps li')];
const X0 = 60, W = 480;
const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
function paint(p) {
  svg.style.setProperty('--rb', seg(p, .1, .34).toFixed(3));
  pourR.setAttribute('width', (W * seg(p, .4, .62)).toFixed(1));
  const s = seg(p, .68, .9);
  smoothR.setAttribute('width', (W * s).toFixed(1));
  screed.setAttribute('x', (X0 - 6 + W * s).toFixed(1));
  screed.setAttribute('opacity', s > 0 && s < 1 ? 1 : 0);
  const on = p < .1 ? 0 : p < .38 ? 1 : p < .66 ? 2 : 3;
  steps.forEach((li, i) => li.classList.toggle('on', still || i === on));
}
function onScroll() {
  bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (still) return;
  const r = sec.getBoundingClientRect();
  paint(Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))));
}
addEventListener('scroll', onScroll, {passive: true});
if (still) paint(1); else onScroll();
