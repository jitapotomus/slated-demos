'use strict';
// Header line, call bar, and "Try a color": each swatch sends a roller across the drawn wall in that color.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const svg = document.getElementById('room'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let planks = '';
for (let x = 0; x < 640; x += 92) planks += `<path d="M${x} 382v58" stroke="#9a6f45" stroke-width="2"/>`;
svg.innerHTML = `
  <rect id="base" width="640" height="362" fill="#e9e4d8"/>
  <clipPath id="wet"><rect id="wetr" width="0" height="362"/></clipPath>
  <rect id="coat" width="640" height="362" fill="#e9e4d8" clip-path="url(#wet)"/>
  <g>
    <rect x="388" y="66" width="168" height="196" fill="#fbfaf6"/>
    <rect x="400" y="78" width="66" height="84" fill="#cfe4ee"/><rect x="478" y="78" width="66" height="84" fill="#cfe4ee"/>
    <rect x="400" y="170" width="66" height="80" fill="#c3dbe7"/><rect x="478" y="170" width="66" height="80" fill="#c3dbe7"/>
    <rect x="378" y="260" width="188" height="12" fill="#fbfaf6"/>
    <rect x="86" y="96" width="150" height="110" fill="#fbfaf6"/><rect x="98" y="108" width="126" height="86" fill="#d9cbb2"/>
    <path d="M98 194l40-44 30 30 22-18 34 32z" fill="#9fb5a3"/><circle cx="196" cy="132" r="10" fill="#f0d9a8"/>
    <rect x="300" y="300" width="18" height="26" rx="3" fill="#fbfaf6"/><circle cx="309" cy="309" r="2" fill="#bbb"/><circle cx="309" cy="318" r="2" fill="#bbb"/>
  </g>
  <rect y="356" width="640" height="26" fill="#fbfaf6"/><rect y="380" width="640" height="60" fill="#b98a5a"/>${planks}
  <g id="roller" opacity="0">
    <path d="M0 64v54h-26v150" fill="none" stroke="#2b2e33" stroke-width="6" stroke-linejoin="round"/>
    <rect id="nap" x="-12" y="-6" width="26" height="140" rx="12" fill="#e9e4d8" stroke="#2b2e33" stroke-width="3"/>
    <rect x="-36" y="250" width="20" height="90" rx="9" fill="#c8553d"/>
  </g>`;
const base = svg.querySelector('#base'), coat = svg.querySelector('#coat'), wetr = svg.querySelector('#wetr');
const roller = svg.querySelector('#roller'), nap = svg.querySelector('#nap');
const cname = document.getElementById('cname'), msg = document.getElementById('msg');
const btns = [...document.querySelectorAll('.swatches button')];
btns.forEach(b => { b.querySelector('i').style.background = b.dataset.c; });

let job = 0;
function paint(color, name) {
  const my = ++job, t0 = performance.now(), dur = still ? 1 : 1300;
  coat.setAttribute('fill', color); nap.setAttribute('fill', color); roller.setAttribute('opacity', still ? '0' : '1');
  svg.setAttribute('aria-label', `Drawing of a room wall painted ${name.toLowerCase()}`);
  cname.textContent = name;
  const step = t => {
    if (my !== job) return;
    const p = Math.min((t - t0) / dur, 1), e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2, x = e * 660;
    wetr.setAttribute('width', x);
    roller.setAttribute('transform', `translate(${x} ${70 + Math.sin(p * Math.PI * 5) * 46})`);
    if (p < 1) requestAnimationFrame(step);
    else { base.setAttribute('fill', color); wetr.setAttribute('width', 0); roller.setAttribute('opacity', '0'); }
  };
  requestAnimationFrame(step);
}
function pick(b, fromUser) {
  btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  paint(b.dataset.c, b.dataset.n);
  if (fromUser && (!msg.value || msg.value.startsWith('Color idea:'))) msg.value = `Color idea: ${b.dataset.n}. `;
}
btns.forEach(b => b.addEventListener('click', () => pick(b, true)));

// first time the wall scrolls into view, the roller shows itself once
const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); pick(btns[1], false); } }, {threshold: .6});
io.observe(svg);
