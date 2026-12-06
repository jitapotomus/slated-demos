'use strict';
// Header shadow, call bar, the brick wall that goes up with the scroll, the lights, and the job picks.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const wall = document.getElementById('wall'), bricksEl = document.getElementById('bricks');
const bulbsEl = document.getElementById('bulbs'), scene = document.querySelector('.scene'), plug = document.getElementById('plug');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 8 courses, laid bottom row first; odd courses start and end with a half brick (running bond)
const ROWS = 8, bricks = [];
for (let r = 0; r < ROWS; r++) {
  const odd = r % 2 === 1, row = [];
  if (odd) row.push('half');
  for (let i = 0; i < (odd ? 9 : 10); i++) row.push('');
  if (odd) row.push('half');
  row.forEach((cls, c) => {
    const s = document.createElement('span');
    if (cls) s.className = cls;
    s.dataset.o = (ROWS - 1 - r) * 100 + c;
    bricksEl.append(s); bricks.push(s);
  });
}
bricks.sort((a, b) => a.dataset.o - b.dataset.o);

const COLORS = ['#f2b134', '#e5533d', '#4fb06d', '#4a90d9', '#f2b134', '#e5533d', '#4fb06d', '#4a90d9', '#f2b134', '#e5533d', '#4fb06d'];
COLORS.forEach((c, i) => {
  const b = document.createElement('i');
  b.style.left = `${(i + .5) / COLORS.length * 100}%`;
  b.style.top = `${10 + Math.abs(Math.sin((i + .5) / COLORS.length * Math.PI * 2)) * 14}px`;
  b.style.setProperty('--c', c);
  bulbsEl.append(b);
});

let autoLit = false;
function setLit(on) {
  scene.classList.toggle('lit', on);
  plug.setAttribute('aria-pressed', String(on));
  plug.textContent = on ? 'Unplug' : 'Plug in the lights';
}
plug.addEventListener('click', () => setLit(!scene.classList.contains('lit')));

function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = wall.getBoundingClientRect();
  const p = reduced ? 1 : Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / (r.height * .8)));
  const n = Math.round(p * bricks.length);
  bricks.forEach((b, i) => b.classList.toggle('on', i < n));
  if (n === bricks.length && !autoLit) { autoLit = true; setTimeout(() => setLit(true), 350); }
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', onScroll);
onScroll();

// picks fill the form's job select
const sel = document.getElementById('svcSel'), say = document.getElementById('pksay');
document.querySelectorAll('.pk').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.pk').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  sel.value = b.dataset.s;
  say.textContent = `"${b.dataset.s}" is now in your request below.`;
  if (b.dataset.s === 'Hanging Christmas lights') setLit(true);
}));
