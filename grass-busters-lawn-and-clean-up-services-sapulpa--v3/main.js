'use strict';
// Call bar and the two-button yard: 1 cuts the tall grass in a wave, 2 sweeps sticks and leaves into a bag.
const bar = document.querySelector('.callbar');
const onScroll = () => { if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7); };
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const svg = document.getElementById('yard'), W = 1200, G = 252;
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const bagX = 1085, bagY = 228;

let s = '<rect x="0" y="0" width="1200" height="260" fill="#a8dcf0"/>';
// back fence
s += '<rect x="0" y="118" width="1200" height="8" fill="#d8c7a0"/><rect x="0" y="160" width="1200" height="8" fill="#d8c7a0"/>';
for (let x = 6; x < W; x += 34) s += `<path d="M${x} 205V104l13-10 13 10v101z" fill="#efe3c4"/>`;
s += `<rect x="0" y="196" width="${W}" height="64" fill="#3c9a3f"/>`;
// junk under the grass
let junk = '';
for (let i = 0; i < 26; i++) {
  const x = 30 + rnd() * 980, y = 214 + rnd() * 34, r = (rnd() - .5) * 140;
  junk += i % 3 ? `<g class="junk"><ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="11" ry="6" fill="${['#c8742a', '#a85b22', '#d99a3a'][i % 3]}" transform="rotate(${r.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/></g>`
               : `<g class="junk"><rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(40 + rnd() * 40).toFixed(0)}" height="6" rx="3" fill="#6b4423" transform="rotate(${(r / 6).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/></g>`;
}
s += junk;
// tall grass clumps (each one scales down on its own, left to right)
const greens = ['#2e8b34', '#3fa443', '#4fb64e', '#277a2d'];
for (let i = 0; i < 150; i++) {
  const x = (i / 150) * W + rnd() * 10, h = 90 + rnd() * 80;
  let d = '';
  for (let k = 0; k < 4; k++) { const bx = x + k * 4 - 6, lean = (rnd() - .5) * 34, w = 3 + rnd() * 3;
    d += `M${(bx - w).toFixed(1)} ${G}Q${(bx + lean * .3).toFixed(1)} ${(G - h * .6).toFixed(1)} ${(bx + lean).toFixed(1)} ${(G - h + k * 8).toFixed(1)}Q${(bx + w).toFixed(1)} ${(G - h * .4).toFixed(1)} ${(bx + w).toFixed(1)} ${G}Z`; }
  s += `<path class="blade" data-x="${x.toFixed(0)}" d="${d}" fill="${greens[i % 4]}"/>`;
}
// the bag
s += `<g class="bag" opacity="0"><path d="M${bagX - 34} ${bagY + 24}c-4-30 4-52 14-62h40c10 10 18 32 14 62z" fill="#1c2a1c"/><path d="M${bagX - 14} ${bagY - 38}l14-10 14 10z" fill="#1c2a1c"/><path d="M${bagX - 22} ${bagY - 6}h44" stroke="#37b24d" stroke-width="4"/></g>`;
svg.innerHTML = s;

const blades = [...svg.querySelectorAll('.blade')], bits = [...svg.querySelectorAll('.junk')], bag = svg.querySelector('.bag');
blades.forEach(b => { b.style.transitionDelay = (b.dataset.x / W * .7).toFixed(2) + 's'; });
const bLawn = document.getElementById('b-lawn'), bClean = document.getElementById('b-clean'), bReset = document.getElementById('b-reset');
const svc = document.getElementById('svc');

bLawn.addEventListener('click', () => {
  if (svg.classList.contains('cut')) return;
  svg.classList.add('cut'); bLawn.setAttribute('aria-pressed', 'true'); bClean.disabled = false; bReset.hidden = false;
  svg.setAttribute('aria-label', 'Drawing of the same yard with the grass cut short; sticks and leaves still lying around');
  svc.value = 'Lawn';
});
bClean.addEventListener('click', () => {
  if (svg.classList.contains('clean')) return;
  svg.classList.add('clean'); bClean.setAttribute('aria-pressed', 'true');
  bag.setAttribute('opacity', '1');
  bits.forEach((el, i) => { const r = el.getBBox();
    el.style.transitionDelay = (i * .025).toFixed(3) + 's';
    el.style.transform = `translate(${(bagX - r.x - r.width / 2).toFixed(0)}px, ${(bagY - 10 - r.y).toFixed(0)}px) scale(.2)`;
    el.style.opacity = '0'; });
  svg.setAttribute('aria-label', 'Drawing of the same yard, grass cut and the mess bagged up');
  svc.value = 'Lawn and clean up';
});
bReset.addEventListener('click', () => {
  svg.classList.remove('cut', 'clean'); bag.setAttribute('opacity', '0');
  bits.forEach(el => { el.style.transitionDelay = '0s'; el.style.transform = ''; el.style.opacity = ''; });
  bLawn.setAttribute('aria-pressed', 'false'); bClean.setAttribute('aria-pressed', 'false'); bClean.disabled = true; bReset.hidden = true;
  svg.setAttribute('aria-label', 'Drawing of an overgrown yard with tall grass, sticks and leaves');
});
