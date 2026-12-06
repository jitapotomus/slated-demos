'use strict';
// Header shadow, call bar, "What's it been through?" (each hard time piles grime on their car; "Give it a good time"
// wipes it clean and writes the list into the request), and photos that come into colour as they scroll in.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const NS = 'http://www.w3.org/2000/svg', grime = document.getElementById('grime'), wipe = document.getElementById('wipe');
const chips = [...document.querySelectorAll('#chips button')], count = document.getElementById('count'), msg = document.getElementById('msg');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// 4 splats per hard time, spread over the body (below the roof, above the road line); fixed seed so it looks the same each visit
let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const splats = chips.map((_, i) => Array.from({length: 4}, () => {
  const e = document.createElementNS(NS, 'ellipse');
  const x = 60 + rnd() * 500, y = 40 + rnd() * (x > 380 ? 300 : 200);
  e.setAttribute('cx', x.toFixed(0)); e.setAttribute('cy', y.toFixed(0));
  e.setAttribute('rx', (8 + rnd() * 18).toFixed(0)); e.setAttribute('ry', (5 + rnd() * 10).toFixed(0));
  if (i % 3 === 1) e.classList.add('dust');
  grime.appendChild(e); return e;
}));
function picked() { return chips.filter(c => c.getAttribute('aria-pressed') === 'true'); }
function show() {
  const n = picked().length;
  count.innerHTML = n ? `<b>${n}</b> hard time${n > 1 ? 's' : ''}. It's earned a good one.` : 'No hard times picked yet.';
}
chips.forEach((c, i) => c.addEventListener('click', () => {
  const on = c.getAttribute('aria-pressed') !== 'true';
  c.setAttribute('aria-pressed', String(on));
  splats[i].forEach((s, k) => setTimeout(() => s.classList.toggle('on', on), calm ? 0 : k * 70));
  show();
}));
document.getElementById('good').addEventListener('click', () => {
  const list = picked().map(c => c.textContent.toLowerCase());
  const rest = msg.value.replace(/^It's been through: [^\n]*\n?/, '');
  if (list.length) msg.value = `It's been through: ${list.join(', ')}.` + (rest ? '\n' + rest : '');
  const clean = () => grime.querySelectorAll('.on').forEach(s => s.classList.remove('on'));
  if (calm) { clean(); location.hash = 'book'; return; }
  wipe.classList.remove('go'); void wipe.getBBox(); wipe.classList.add('go');
  setTimeout(clean, 350);
  setTimeout(() => document.getElementById('book').scrollIntoView({behavior: 'smooth'}), 1100);
});

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .5});
document.querySelectorAll('.gallery figure').forEach(f => io.observe(f));
