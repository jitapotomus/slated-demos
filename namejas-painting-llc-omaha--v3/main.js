'use strict';
// Header line, call bar, and "Color the house": a brush sweeps the first coat on scroll, then siding / trim / door picks.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const COLORS = {
  siding: [['Fog gray', '#9aa3a8'], ['Sage', '#8fa38a'], ['Navy', '#2f4560'], ['Butter', '#e7cf8a'], ['Clay', '#b8735a'], ['Charcoal', '#3b4044']],
  trim: [['Bright white', '#f7f6f2'], ['Cream', '#efe4c8'], ['Black', '#1f2326'], ['Stone', '#c9c2b4'], ['Navy', '#2f4560'], ['Forest', '#2f5240']],
  door: [['Barn red', '#a8322a'], ['Black', '#1f2326'], ['Teal', '#1f6b6b'], ['Mustard', '#d4a12a'], ['Navy', '#2f4560'], ['Natural wood', '#9a6b42']]
};
const pick = {siding: 0, trim: 0, door: 0};
const art = document.getElementById('art'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;

let lap = '';
for (let y = 196; y < 392; y += 14) lap += `<path d="M120 ${y}h360" stroke="rgba(0,0,0,.13)" stroke-width="1.5"/>`;
const win = (x, y) => `<rect class="paintable trim" x="${x - 6}" y="${y - 6}" width="68" height="84" fill="#f7f6f2"/><rect x="${x}" y="${y}" width="56" height="72" fill="#bcd3df"/><path d="M${x + 28} ${y}v72M${x} ${y + 36}h56" stroke="#f7f6f2" stroke-width="4" class="mull"/>`;
art.innerHTML = `
  <rect width="600" height="440" fill="#d9e4ea"/>
  <rect y="392" width="600" height="48" fill="#7f9a6a"/><path d="M270 392h60l20 48h-100z" fill="#c9c2b4"/>
  <clipPath id="coatClip"><rect id="coatR" x="110" y="80" width="0" height="320"/></clipPath>
  <rect x="120" y="180" width="360" height="212" fill="#ebe7df"/>
  <path d="M120 180 300 84 480 180z" fill="#ebe7df"/>
  <g clip-path="url(#coatClip)">
    <rect class="paintable siding" x="120" y="180" width="360" height="212" fill="#9aa3a8"/>
    <path class="paintable siding" d="M120 180 300 84 480 180z" fill="#9aa3a8"/>
  </g>
  ${lap}
  <path d="M96 186 300 72 504 186" fill="none" stroke="#3a3f44" stroke-width="16" stroke-linejoin="round"/>
  <path class="paintable trim fascia" d="M108 186 300 80 492 186" fill="none" stroke="#f7f6f2" stroke-width="6"/>
  <rect class="paintable trim" x="114" y="180" width="10" height="212" fill="#f7f6f2"/><rect class="paintable trim" x="476" y="180" width="10" height="212" fill="#f7f6f2"/>
  <circle cx="300" cy="140" r="16" fill="#bcd3df"/><circle class="paintable trim" cx="300" cy="140" r="16" fill="none" stroke="#f7f6f2" stroke-width="5"/>
  ${win(160, 206)}${win(384, 206)}${win(160, 300)}${win(384, 300)}
  <rect class="paintable trim" x="264" y="290" width="72" height="102" fill="#f7f6f2"/>
  <rect class="paintable door" id="door" x="274" y="300" width="52" height="92" fill="#a8322a"/>
  <rect x="282" y="310" width="36" height="30" fill="rgba(0,0,0,.12)"/><rect x="282" y="348" width="36" height="34" fill="rgba(0,0,0,.12)"/>
  <circle cx="318" cy="350" r="3" fill="#e2c26a"/>
  <g id="brush" opacity="0">
    <rect x="-14" y="-70" width="28" height="56" rx="4" fill="#d9c7a3"/><rect x="-16" y="-16" width="32" height="14" fill="#9aa0a6"/>
    <path d="M-16 -2h32l-3 30h-26z" fill="#9aa3a8" id="bristle"/><rect x="-6" y="-130" width="12" height="62" rx="5" fill="#b8322a"/>
  </g>`;
const coatR = art.querySelector('#coatR'), brush = art.querySelector('#brush'), bristle = art.querySelector('#bristle');
const msg = document.getElementById('msg'), sw = document.getElementById('sw');
let part = 'siding';

function apply(p, fromUser) {
  const [name, hex] = COLORS[p][pick[p]];
  art.querySelectorAll('.paintable.' + p).forEach(el => el.classList.contains('fascia') || (p === 'trim' && el.getAttribute('fill') === 'none') ? el.setAttribute('stroke', hex) : el.setAttribute('fill', hex));
  if (p === 'trim') art.querySelectorAll('.mull').forEach(el => el.setAttribute('stroke', hex));
  if (p === 'siding') bristle.setAttribute('fill', hex);
  document.getElementById('p-' + p).textContent = name;
  const names = ['siding', 'trim', 'door'].map(k => `${k[0].toUpperCase() + k.slice(1)} ${COLORS[k][pick[k]][0].toLowerCase()}`);
  art.setAttribute('aria-label', 'Drawing of a two-story house: ' + names.join(', '));
  if (fromUser && (!msg.value || msg.value.startsWith('Color ideas:'))) msg.value = `Color ideas: ${names.join(', ')}. `;
}
function drawSwatches() {
  sw.innerHTML = '';
  COLORS[part].forEach(([name, hex], i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.style.background = hex; b.title = name; b.setAttribute('aria-label', name);
    b.setAttribute('aria-pressed', String(i === pick[part]));
    b.addEventListener('click', () => { pick[part] = i; drawSwatches(); apply(part, true); });
    sw.appendChild(b);
  });
}
document.querySelectorAll('.parts button').forEach(b => b.addEventListener('click', () => {
  part = b.dataset.part;
  document.querySelectorAll('.parts button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  drawSwatches();
}));
drawSwatches();

// first coat: the brush sweeps the siding in, side to side, the first time the house scrolls into view
function sweep() {
  if (still) { coatR.setAttribute('width', 400); return; }
  const t0 = performance.now(), dur = 1500; brush.setAttribute('opacity', '1');
  const step = t => {
    const p = Math.min((t - t0) / dur, 1), e = 1 - (1 - p) ** 2, x = 110 + e * 390;
    coatR.setAttribute('width', e * 400);
    brush.setAttribute('transform', `translate(${x} ${250 + Math.sin(p * Math.PI * 6) * 70}) rotate(${Math.sin(p * Math.PI * 6) * 8})`);
    if (p < 1) requestAnimationFrame(step); else brush.setAttribute('opacity', '0');
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); sweep(); } }, {threshold: .5});
io.observe(art);
