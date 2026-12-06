'use strict';
// Header shadow + call bar, and "Where the pipes go": each gold pipe in the house drawing draws itself over its own
// slice of the section's scroll (street and slab first, then the walls, then the fixtures light up).
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const sec = document.getElementById('pipes'), plan = document.getElementById('plan');
const stages = [...document.querySelectorAll('.stages li')];
const pipes = [...document.querySelectorAll('.pipe')].map(p => {
  const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
  return {p, L, a: +p.dataset.a, b: +p.dataset.b};
});
const clamp = t => Math.max(0, Math.min(1, t));
function draw(k) {
  pipes.forEach(({p, L, a, b}) => { p.style.strokeDashoffset = (L * (1 - clamp((k - a) / (b - a)))).toFixed(1); });
  plan.classList.toggle('done', k > .72);
  const n = k < .34 ? 0 : k < .7 ? 1 : 2;
  stages.forEach((s, i) => s.classList.toggle('on', i === n));
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (calm) return;
  const r = sec.getBoundingClientRect();
  draw(clamp(-r.top / (r.height - innerHeight) * 1.15));
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', onScroll);
if (calm) draw(1); else onScroll();
