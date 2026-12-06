'use strict';
// Header shade, call bar, and the grind band: scroll progress (0..1) sinks the stump under the grass line,
// spins the cutting wheel down with it, grows the chip pile and lights the matching step.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
const band = document.getElementById('grind'), stump = document.querySelector('[data-stump]');
const wheel = document.querySelector('[data-wheel]'), spin = document.querySelector('[data-spin]');
const chips = document.querySelector('[data-chips]'), steps = [...document.querySelectorAll('[data-stages] li')];
const teeth = wheel.querySelector('.teeth');
for (let i = 0; i < 14; i++) {
  const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  r.setAttribute('x', -6); r.setAttribute('y', -54); r.setAttribute('width', 12); r.setAttribute('height', 16); r.setAttribute('rx', 2);
  r.setAttribute('transform', `rotate(${i * 360 / 14})`); teeth.appendChild(r);
}
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function grind(p) {
  const sink = p * 158; // trunk top goes from y=120 to below the grass (y~278)
  stump.setAttribute('transform', `translate(0 ${sink})`);
  wheel.setAttribute('transform', `translate(${392 - p * 40} ${96 + sink * .92})`);
  spin.setAttribute('transform', `rotate(${p * 900})`);
  chips.setAttribute('ry', (1 + p * 22).toFixed(1));
  const stage = p < .2 ? 0 : p < .85 ? 1 : 2;
  steps.forEach((li, i) => li.classList.toggle('on', i === stage));
}
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (still) return;
  const r = band.getBoundingClientRect();
  grind(Math.min(1, Math.max(0, (innerHeight * .8 - r.top) / (r.height * .9))));
}
addEventListener('scroll', onScroll, {passive: true});
if (still) grind(1); else onScroll();
