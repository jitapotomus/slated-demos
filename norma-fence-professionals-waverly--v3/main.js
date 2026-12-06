'use strict';
// Header line, call bar, and "Watch it go up": posts, then rails, then boards build as the drawing scrolls by.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const svg = document.getElementById('yard'), svc = document.getElementById('svc');
const GROUND = 300, POSTS = [40, 120, 200, 280, 360, 440, 520, 600];
const STYLE = {
  privacy: {h: 150, post: '#6b4a32', rail: '#7e5a3c', board: '#b07a4c', name: 'privacy fence'},
  picket: {h: 92, post: '#f4f2ec', rail: '#e8e4da', board: '#fbfaf6', name: 'picket fence'},
  ranch: {h: 104, post: '#f4f2ec', rail: '#fbfaf6', board: null, name: 'ranch rail fence'},
  chain: {h: 112, post: '#8d979c', rail: '#8d979c', board: 'mesh', name: 'chain link fence'}
};
let style = 'privacy', last = -1;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function draw(p) {
  const s = STYLE[style], top = GROUND - s.h;
  let out = `<rect width="640" height="360" fill="#d6e5ea"/>
    <path d="M0 250 Q160 228 320 244 T640 236 V300 H0z" fill="#c9cfa4"/>
    <rect x="430" y="196" width="150" height="70" fill="#9aa5a8"/><path d="M420 200 505 156 590 200z" fill="#5d6b70"/>
    <rect y="${GROUND}" width="640" height="60" fill="#8ea36a"/>`;
  // posts drop in one by one (0 - .35)
  POSTS.forEach((x, i) => {
    const t = clamp((p - i * .035) / .1), y = top - 14 + (1 - t) * -160;
    if (t <= 0) return;
    out += `<g opacity="${t}"><rect x="${x - 7}" y="${y}" width="14" height="${GROUND - top + 14}" fill="${s.post}" stroke="rgba(0,0,0,.25)"/>`;
    if (style === 'chain') out += `<circle cx="${x}" cy="${y}" r="7" fill="${s.post}"/>`;
    out += `</g>`;
  });
  // rails (.35 - .55)
  const rp = clamp((p - .35) / .2), rails = style === 'ranch' ? [.12, .45, .78] : style === 'chain' ? [0] : [.22, .78];
  if (rp > 0) rails.forEach(f => {
    const y = top + f * s.h, w = (600 - 40) * rp;
    out += `<rect x="40" y="${y - 4}" width="${w}" height="${style === 'ranch' ? 14 : 8}" fill="${s.rail}" stroke="rgba(0,0,0,.2)"/>`;
  });
  // boards fill left to right (.55 - 1)
  const bp = clamp((p - .55) / .45), end = 40 + 560 * bp;
  if (bp > 0 && s.board === 'mesh') {
    out += `<defs><pattern id="m" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H14M0 0V14" stroke="#a3acb0" stroke-width="1.6" fill="none"/></pattern></defs>
      <rect x="40" y="${top}" width="${end - 40}" height="${s.h}" fill="url(#m)"/>`;
  } else if (bp > 0 && s.board) {
    const bw = style === 'picket' ? 14 : 20, gap = style === 'picket' ? 12 : 1;
    for (let x = 33; x + bw <= end + 7; x += bw + gap) {
      out += style === 'picket'
        ? `<path d="M${x} ${GROUND - 4}V${top + 8}l${bw / 2} -10 ${bw / 2} 10V${GROUND - 4}z" fill="${s.board}" stroke="rgba(0,0,0,.18)"/>`
        : `<rect x="${x}" y="${top}" width="${bw}" height="${s.h - 2}" fill="${s.board}" stroke="rgba(0,0,0,.18)"/>`;
    }
  }
  if (style !== 'privacy' && style !== 'chain' && bp > 0) POSTS.forEach(x => { out += `<rect x="${x - 7}" y="${top - 14}" width="14" height="6" fill="rgba(0,0,0,.08)"/>`; });
  svg.innerHTML = out;
  svg.setAttribute('aria-label', `Drawing of a ${s.name} going up in a yard`);
}
let ticking = false;
function frame() {
  ticking = false;
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = svg.getBoundingClientRect();
  const p = Math.round(clamp((innerHeight - r.top) / (innerHeight * .85), .12) * 200) / 200;
  if (p !== last) { last = p; draw(p); }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
addEventListener('resize', frame);

document.querySelectorAll('.styles button').forEach(b => b.addEventListener('click', () => {
  style = b.dataset.s;
  document.querySelectorAll('.styles button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  svc.value = b.textContent;
  last = -1; frame();
}));
frame();
