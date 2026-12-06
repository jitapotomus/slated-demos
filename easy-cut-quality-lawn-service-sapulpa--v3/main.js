'use strict';
// Header shadow, phone call bar, and the "shaggy to striped" lawn: scroll drives a mower across tall grass.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const svg = document.getElementById('lawn'), pct = document.getElementById('pct'), again = document.getElementById('again');
const W = 1200, G = 230, still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// seeded random so the grass looks the same on every visit
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function blades(color, top, n) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = rnd() * W, h = top + rnd() * 60, lean = (rnd() - .5) * 26, w = 3 + rnd() * 4;
    d += `M${(x - w).toFixed(1)} ${G}Q${(x + lean * .4).toFixed(1)} ${(G - h * .6).toFixed(1)} ${(x + lean).toFixed(1)} ${(G - h).toFixed(1)}Q${(x + lean * .2 + w).toFixed(1)} ${(G - h * .5).toFixed(1)} ${(x + w).toFixed(1)} ${G}Z`;
  }
  return `<path d="${d}" fill="${color}"/>`;
}
let stripes = '';
for (let y = 70, i = 0; y < G; y += 32, i++) stripes += `<rect x="0" y="${y}" width="${W}" height="32" fill="${i % 2 ? '#4f9a44' : '#3d8538'}"/>`;
let hedge = 'M0 74V44'; for (let x = 0; x < W; x += 110) hedge += `q55 ${-34 - (x / 110 % 3) * 6} 110 0`;
hedge = `<path d="${hedge}V74Z" fill="#1d4f25"/>`;
const mower = `<g id="mower">
  <rect x="-150" y="168" width="128" height="30" rx="8" fill="#ffffff"/>
  <rect x="-150" y="192" width="128" height="8" fill="#d7e2d2"/>
  <path d="M-118 168v-30h44l16 30z" fill="#ffffff"/>
  <rect x="-112" y="124" width="30" height="16" rx="5" fill="#133a1b"/>
  <path d="M-58 168l-6-38" stroke="#133a1b" stroke-width="6" stroke-linecap="round"/>
  <path d="M-76 128h22" stroke="#133a1b" stroke-width="7" stroke-linecap="round"/>
  <circle cx="-128" cy="204" r="22" fill="#1b1f1b"/><circle cx="-128" cy="204" r="9" fill="#c3e46a"/>
  <circle cx="-38" cy="210" r="15" fill="#1b1f1b"/><circle cx="-38" cy="210" r="6" fill="#c3e46a"/>
</g>`;
svg.innerHTML = `${stripes}${hedge}<clipPath id="uncut"><rect id="cutr" x="0" y="0" width="${W}" height="${G}"/></clipPath>
  <g clip-path="url(#uncut)"><rect x="0" y="178" width="${W}" height="${G - 178}" fill="#3a7633"/>${blades('#2f6a2c', 90, 260)}${blades('#3f8236', 70, 240)}${blades('#55963f', 50, 200)}</g>${mower}`;
const cutr = document.getElementById('cutr'), mw = document.getElementById('mower');

function draw(p) {
  p = Math.max(0, Math.min(1, p));
  const x = p * (W + 160);
  cutr.setAttribute('x', Math.min(x - 30, W)); cutr.setAttribute('width', Math.max(W - x + 30, 0));
  mw.setAttribute('transform', `translate(${x} ${p > 0 && p < 1 ? Math.sin(x / 9) * 1.5 : 0})`);
  pct.textContent = Math.round(p * 100);
}

let auto = null;
function fromScroll() {
  if (auto !== null) return;
  const r = svg.getBoundingClientRect(), vh = innerHeight;
  draw((vh * .9 - r.top) / (vh * .65));
}
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (!still) fromScroll();
}
addEventListener('scroll', onScroll, {passive: true}); addEventListener('resize', onScroll); onScroll();
if (still) draw(1);

again.addEventListener('click', () => {
  const t0 = performance.now(), dur = still ? 1 : 2600;
  auto = 0;
  const step = t => { const p = Math.min((t - t0) / dur, 1); draw(p); if (p < 1) requestAnimationFrame(step); else auto = null; };
  requestAnimationFrame(step);
});
