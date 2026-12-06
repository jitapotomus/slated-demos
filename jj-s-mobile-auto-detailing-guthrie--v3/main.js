'use strict';
// Header shadow + call bar, and "Where's the car?": pick a spot and JJ's van drives the road to it on the little map;
// the pick fills "Where's the car?" in the request form.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const van = document.getElementById('van'), trip = document.getElementById('trip'), spot = document.getElementById('spot');
const picks = [...document.querySelectorAll('.picks button')];
const said = {home: 'to your house', work: 'to where you work', else: 'wherever the car is'};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let raf = 0;
function place(path, d) {
  const L = path.getTotalLength(), at = Math.min(d * L, L - 2), p = path.getPointAtLength(d * L);
  const a0 = path.getPointAtLength(at), a1 = path.getPointAtLength(at + 2);
  const a = Math.atan2(a1.y - a0.y, a1.x - a0.x) * 180 / Math.PI;
  van.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(1.35)`);
}
function go(to) {
  const path = document.getElementById('r-' + to);
  document.querySelectorAll('.route,.dest').forEach(e => e.classList.remove('on'));
  path.classList.add('on');
  picks.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.to === to)));
  spot.value = picks.find(b => b.dataset.to === to).textContent;
  trip.textContent = `On the way ${said[to]}...`;
  cancelAnimationFrame(raf);
  const done = () => { document.querySelector(`.dest[data-for="${to}"]`).classList.add('on'); trip.innerHTML = `<b>Van's there.</b> Book it for that spot below.`; };
  if (calm) { place(path, 1); done(); return; }
  const t0 = performance.now(), T = 600 + path.getTotalLength() * 1.6;
  const step = t => { const k = Math.min(1, (t - t0) / T), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    place(path, e); if (k < 1) raf = requestAnimationFrame(step); else done(); };
  raf = requestAnimationFrame(step);
}
picks.forEach(b => b.addEventListener('click', () => go(b.dataset.to)));
