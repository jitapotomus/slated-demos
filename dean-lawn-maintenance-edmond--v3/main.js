'use strict';
// Header shadow, call bar, the blade row (tall uneven grass gets cut level as you scroll past the hero),
// and the yard picker (tap a part of the yard: it mows in and goes into the request).
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg', svg = document.getElementById('blades'), hero = document.querySelector('.hero');

// blades shaped like the logo's letters: tall, curved, pointed
const blades = [];
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
for (let x = 6; x < 1440; x += 15) {
  const p = document.createElementNS(NS, 'path');
  blades.push({p, x: x + rnd() * 6, w: 7 + rnd() * 5, tall: 70 + rnd() * 66, lean: (rnd() - .5) * 26});
  svg.appendChild(p);
}
const base = document.createElementNS(NS, 'rect');
base.setAttribute('x', 0); base.setAttribute('y', 128); base.setAttribute('width', 1440); base.setAttribute('height', 13);
svg.appendChild(base);
const CUT = 40;
function drawBlades(t) {
  for (const b of blades) {
    const h = b.tall + (CUT - b.tall) * t, lean = b.lean * (1 - t);
    b.p.setAttribute('d', `M${b.x - b.w} 140Q${b.x - b.w * .2} ${140 - h * .55} ${b.x + lean} ${140 - h}Q${b.x + b.w * .3} ${140 - h * .5} ${b.x + b.w} 140Z`);
  }
}

let ticking = false;
function frame() {
  ticking = false;
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = hero.getBoundingClientRect();
  drawBlades(calm ? 1 : Math.max(0, Math.min(1, (innerHeight * .9 - r.bottom) / (innerHeight * .5))));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
frame();

// yard picker
const plan = document.getElementById('plan'), sum = document.getElementById('sum'), msg = document.getElementById('msg');
const zoneBtns = [...document.querySelectorAll('#zones button')], oftenBtns = [...document.querySelectorAll('#often button')];
function setZone(z, on) {
  zoneBtns.find(b => b.dataset.z === z).setAttribute('aria-pressed', String(on));
  plan.querySelector(`.z[data-z="${z}"]`).classList.toggle('on', on);
  update();
}
function update() {
  const zones = zoneBtns.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent.toLowerCase());
  const often = oftenBtns.find(b => b.getAttribute('aria-pressed') === 'true');
  const line = [zones.length && `Yard: ${zones.join(', ')}`, often && `How often: ${often.textContent.toLowerCase()}`].filter(Boolean).join('. ');
  sum.textContent = line ? line + '.' : 'Nothing picked yet.';
  const rest = msg.value.replace(/^(Yard|How often): [^\n]*\n?/, '');
  msg.value = (line ? line + '.' : '') + (rest ? (line ? '\n' : '') + rest : '');
}
zoneBtns.forEach(b => b.addEventListener('click', () => setZone(b.dataset.z, b.getAttribute('aria-pressed') !== 'true')));
plan.querySelectorAll('.z').forEach(g => g.addEventListener('click', () => setZone(g.dataset.z, !g.classList.contains('on'))));
oftenBtns.forEach(b => b.addEventListener('click', () => { oftenBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b))); update(); }));
