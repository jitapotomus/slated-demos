'use strict';
// Call bar + "A steady hand": as the section scrolls by, a brush cuts in a clean line where the wall meets the ceiling.
const bar = document.querySelector('.callbar');
const svg = document.getElementById('corner');
svg.innerHTML = `
  <rect width="640" height="400" fill="#f7f4ec"/>
  <rect width="640" height="120" fill="#fbfaf6"/>
  <path d="M0 120h640" stroke="#e0d9c8" stroke-width="2"/>
  <rect x="0" y="352" width="640" height="48" fill="#e9e1cf"/><rect x="0" y="344" width="640" height="10" fill="#fbfaf6"/>
  <path d="M0 126h640" stroke="#b9ae95" stroke-width="1.5" stroke-dasharray="6 7"/>
  <text x="24" y="250" font-family="Crete Round, serif" font-size="26" fill="#b9ae95">Keep scrolling: the brush follows the line.</text>
  <clipPath id="cut"><rect id="cutR" x="0" y="0" width="0" height="400"/></clipPath>
  <g clip-path="url(#cut)">
    <path d="M0 122h640v222H0z" fill="#1e4a3a"/>
    <path d="M0 122h640" stroke="#143529" stroke-width="2"/>
  </g>
  <g id="br">
    <rect x="-18" y="-6" width="40" height="18" rx="2" fill="#9ca3a0" transform="rotate(-30)"/>
    <path d="M-10 8 L18 -8 L34 22 L4 36Z" fill="#1e4a3a"/>
    <rect x="-8" y="-104" width="22" height="84" rx="8" fill="#d4a84b" transform="rotate(-30)"/>
  </g>`;
const cutR = svg.querySelector('#cutR'), br = svg.querySelector('#br');
let ticking = false;
function frame() {
  ticking = false;
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = svg.getBoundingClientRect();
  // 0 when the drawing's top enters the bottom of the screen, 1 when it reaches the upper third
  const p = Math.max(.1, Math.min(1, (innerHeight - r.top) / (innerHeight * .75)));
  const x = p * 660;
  cutR.setAttribute('width', x);
  br.setAttribute('transform', `translate(${Math.min(x, 640)} ${p < 1 ? 118 : 104})`);
  br.style.opacity = p >= 1 ? '0' : '1';
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
addEventListener('resize', frame); frame();
