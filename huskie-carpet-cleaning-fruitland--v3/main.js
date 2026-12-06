'use strict';
// Header shadow, phone call bar, paw prints that walk in and get cleaned on scroll, and the service picker.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const NS = 'http://www.w3.org/2000/svg';
const band = document.getElementById('tracks'), printsG = document.getElementById('prints');
const wand = document.getElementById('wand'), cleanRect = document.getElementById('cleanRect');
const prints = [];
for (let i = 0; i < 15; i++) {
  const u = document.createElementNS(NS, 'use');
  const x = 40 + i * 78, y = 150 + (i % 2 ? 34 : -34) + Math.sin(i * .7) * 14;
  u.setAttribute('href', '#paw'); u.setAttribute('width', '56'); u.setAttribute('height', '62');
  u.setAttribute('x', '-28'); u.setAttribute('y', '-31');
  u.setAttribute('transform', `translate(${x} ${y}) rotate(${90 + (i % 2 ? 8 : -8)})`);
  printsG.appendChild(u); prints.push([u, x]);
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(p) {
  // prints are already there (tracked in); as you scroll the wand sweeps left to right and lifts them
  const shown = prints.length;
  const wx = p <= .3 ? -60 : (p - .3) / .7 * 1300 - 60;
  prints.forEach(([u, x], i) => { u.classList.toggle('on', i < shown); u.classList.toggle('gone', x < wx - 14); });
  wand.setAttribute('transform', `translate(${wx} 0)`);
  cleanRect.setAttribute('width', String(Math.max(0, wx)));
  band.classList.toggle('clean', p > .6);
}
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (reduced) return;
  const r = band.querySelector('.rug').getBoundingClientRect(), start = innerHeight * .95, end = innerHeight * .2;
  paint(Math.min(1, Math.max(0, (start - r.top) / (start - end))));
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', onScroll);
if (reduced) paint(.75); else onScroll();

// service picker: swap the photo (tile gets a drawn floor) and preselect the form
const vimg = document.getElementById('vimg'), tile = document.querySelector('.tile'), vcap = document.getElementById('vcap'), sel = document.getElementById('svcSel');
document.querySelectorAll('.it').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.it').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  vcap.textContent = b.dataset.s; sel.value = b.dataset.s;
  const src = b.dataset.img;
  tile.hidden = !!src;
  if (!src) { vimg.alt = ''; return; }
  vimg.classList.add('fade');
  setTimeout(() => { vimg.src = src; vimg.alt = b.dataset.alt; vimg.classList.remove('fade'); }, 180);
}));
