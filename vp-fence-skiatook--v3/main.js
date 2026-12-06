'use strict';
// Header line, call bar, and the fence picker: each pick redraws the fence and sets the estimate form.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const G = 250; // ground line in the 1200 x 260 drawing
const wood = (skip = -1) => { let s = ''; for (let i = 0, x = 0; x < 1200; i++, x += 40) { if (i === skip) continue;
  s += `<path d="M${x} ${G}V70l6-8h28l6 8V${G}z" fill="${i % 2 ? '#a46f3f' : '#b07a48'}" stroke="#6e4826" stroke-width="2"/>`; } return s; };
const board = i => { const x = i * 40; return `<path class="slide" d="M${x} ${G}V70l6-8h28l6 8V${G}z" fill="#c38a54" stroke="#6e4826" stroke-width="2"/>`; };
const vinyl = () => { let s = '<rect x="0" y="110" width="1200" height="12" fill="#e6ebf2"/><rect x="0" y="200" width="1200" height="12" fill="#e6ebf2"/>';
  for (let x = 8; x < 1200; x += 40) s += `<path d="M${x} ${G}V92l12-14 12 14V${G}z" fill="#f6f8fb"/>`;
  for (let x = 0; x <= 1200; x += 240) s += `<rect x="${x - 12}" y="64" width="24" height="${G - 64}" fill="#fff"/><rect x="${x - 16}" y="56" width="32" height="12" fill="#fff"/>`; return s; };
const chain = () => { let s = '<defs><pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="none" stroke="#a9b2bf" stroke-width="2"/></pattern></defs>';
  s += `<rect x="0" y="80" width="1200" height="${G - 80}" fill="url(#mesh)"/><rect x="0" y="74" width="1200" height="9" rx="4" fill="#c3cad4"/>`;
  for (let x = 0; x <= 1200; x += 200) s += `<rect x="${x - 6}" y="66" width="12" height="${G - 66}" rx="6" fill="#d7dde5"/>`; return s; };
const farm = () => { let s = ''; const ys = [118, 140, 160, 178, 194, 208, 220, 232];
  ys.forEach(y => { s += `<path d="M0 ${y}H1200" stroke="#b9c1cb" stroke-width="2.5"/>`; });
  for (let x = 6; x < 1200; x += 14) s += `<path d="M${x} 118V${G - 10}" stroke="#8d96a1" stroke-width="1.5"/>`;
  for (let x = 0; x <= 1200; x += 150) s += `<rect x="${x - 9}" y="96" width="18" height="${G - 96}" rx="5" fill="#8a6440"/><ellipse cx="${x}" cy="97" rx="9" ry="3" fill="#a77d55"/>`; return s; };
const gate = () => { let s = wood().replace(/<path d="M(4[89]\d|5\d\d|6\d\d|7[01]\d) [^>]*>/g, '');
  s += '<g><rect x="482" y="74" width="236" height="170" fill="#bf8650" stroke="#6e4826" stroke-width="3"/>';
  for (let x = 482; x < 718; x += 29.5) s += `<path d="M${x} 74v170" stroke="#8a5a30" stroke-width="2"/>`;
  s += '<path d="M488 92h224M488 226h224M490 226 710 92" stroke="#6e4826" stroke-width="12"/><rect x="474" y="96" width="22" height="8" fill="#111"/><rect x="474" y="212" width="22" height="8" fill="#111"/><circle cx="702" cy="160" r="6" fill="#111"/></g>';
  return s; };
const DRAW = {
  wood: [() => wood(), 'Wood fence', 'Wood fences: privacy and picket, built from boards and posts.'],
  vinyl: [vinyl, 'Vinyl fence', 'Vinyl fences: clean white panels that never need paint.'],
  chain: [chain, 'Chain link fence', 'Chain link: posts, top rail and woven wire mesh.'],
  farm: [farm, 'Farm fencing', 'Farm fencing: posts and wire for pasture and land.'],
  gate: [gate, 'Gate', 'Gates: a way through any fence, walk-through or wide.'],
  repair: [() => wood(14) + board(14), 'Fence repair', 'Fence repair: broken boards and leaning sections put right.'],
  stain: [() => wood() + '<rect class="stain" x="0" y="60" width="1200" height="190" fill="#5e2f12" opacity=".5"/>', 'Fence staining', 'Fence staining: color and protection for wood fences.'],
};
const svg = document.getElementById('fence'), note = document.getElementById('kind-note'), svc = document.getElementById('svc');
const btns = [...document.querySelectorAll('.picker button')];
function show(kind, setForm) {
  const [fn, label, text] = DRAW[kind];
  svg.innerHTML = `<g class="draw">${fn()}</g>`;
  svg.setAttribute('aria-label', 'Drawing of a ' + label.toLowerCase());
  note.textContent = text;
  btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
  if (setForm) svc.value = label;
}
btns.forEach(b => b.addEventListener('click', () => show(b.dataset.kind, true)));
show('wood', false);
