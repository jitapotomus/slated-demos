'use strict';
// Header shadow, call bar, the sun you drag across a summer day (tree shadow follows), and the yard chips.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const svg = document.getElementById('yardsvg'), sun = document.getElementById('sun'), shadow = document.getElementById('shadow');
const hs = document.getElementById('houseShade'), sky = document.getElementById('sky'), range = document.getElementById('t'), say = document.getElementById('ssay');
const TREE = 470, HOUSE_R = 280;
function hour(p) { const h = 6 + 14 * p, hh = Math.floor(h), m = h - hh >= .5 ? '30' : '00'; return `${hh % 12 || 12}:${m} ${hh < 12 ? 'AM' : 'PM'}`; }
function set(p) {
  const x = 60 + 680 * p, y = (1 - p) ** 2 * 270 + 2 * (1 - p) * p * -60 + p * p * 270, e = Math.sin(Math.PI * p);
  sun.setAttribute('cx', x.toFixed(1)); sun.setAttribute('cy', y.toFixed(1));
  const dir = x < TREE ? 1 : -1, L = Math.min(430, 40 + 140 * (1 / Math.max(e, .12) - 1));
  shadow.setAttribute('cx', (TREE + dir * L / 2).toFixed(1)); shadow.setAttribute('rx', Math.max(60, L / 2 + 24).toFixed(1));
  const onHouse = dir < 0 && TREE - L < HOUSE_R - 20;
  hs.setAttribute('opacity', onHouse ? '.28' : '0');
  sky.setAttribute('fill', e < .45 ? '#f3dcc0' : '#cfe6ef');
  say.textContent = `${hour(p)}. ` + (onHouse ? 'The tree is shading the house. Cooler inside.' : e > .85 ? 'Sun is high, the shade tucks under the tree.' : dir > 0 ? 'Morning sun: the shadow falls away from the house.' : 'Afternoon: the shadow is swinging toward the house.');
}
range.addEventListener('input', () => set(range.value / 100));
let drag = false;
function fromPointer(e) {
  const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 800;
  const p = Math.min(1, Math.max(0, (x - 60) / 680));
  range.value = Math.round(p * 100); set(p);
}
svg.addEventListener('pointerdown', e => { drag = true; svg.setPointerCapture(e.pointerId); fromPointer(e); });
svg.addEventListener('pointermove', e => { if (drag) fromPointer(e); });
svg.addEventListener('pointerup', () => { drag = false; });
svg.addEventListener('pointercancel', () => { drag = false; });
set(range.value / 100);

const msg = document.getElementById('msg'), csay = document.getElementById('csay'), picked = [];
document.querySelectorAll('.chip').forEach(c => {
  c.setAttribute('aria-pressed', 'false');
  c.addEventListener('click', () => {
    const on = c.getAttribute('aria-pressed') !== 'true', t = c.textContent;
    c.setAttribute('aria-pressed', String(on));
    on ? picked.push(t) : picked.splice(picked.indexOf(t), 1);
    const rest = msg.value.replace(/^Yard: .*?\.\n?/, '');
    msg.value = picked.length ? `Yard: ${picked.join(', ')}.` + (rest ? '\n' + rest : '') : rest;
    csay.textContent = picked.length ? `${picked.length} picked. They're in your request below.` : '';
  });
});
