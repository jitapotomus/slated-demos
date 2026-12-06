'use strict';
// Header shadow + call bar, and "Two barrels. No dust.": a dust layer over the car photo. Each barrel button blasts
// one half clean (an expanding hole + dust flying off), a finger or mouse wipes dust, "Dust it back up" resets.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const range = document.getElementById('range'), dc = document.getElementById('dustc'), pc = document.getElementById('puffs');
const dx = dc.getContext('2d'), px = pc.getContext('2d'), status = document.getElementById('status');
const btns = [...document.querySelectorAll('.bar-btn')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, H = 0, fired = [false, false], parts = [], anim = 0;

function dust() {
  const r = range.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
  W = dc.width = pc.width = Math.round(r.width * k); H = dc.height = pc.height = Math.round(r.height * k);
  dx.globalCompositeOperation = 'source-over';
  dx.fillStyle = 'rgba(190,164,122,.94)'; dx.fillRect(0, 0, W, H);
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 1400; i++) {                         // grain: light and dark specks
    dx.fillStyle = rnd() < .5 ? 'rgba(120,96,64,.18)' : 'rgba(236,222,196,.22)';
    dx.beginPath(); dx.arc(rnd() * W, rnd() * H, (rnd() * 3 + .6) * k, 0, 7); dx.fill();
  }
  dx.strokeStyle = 'rgba(236,222,196,.18)'; dx.lineWidth = 2 * k;   // a few finger streaks people leave in dust
  for (let i = 0; i < 6; i++) { const y = rnd() * H; dx.beginPath(); dx.moveTo(rnd() * W * .3, y); dx.quadraticCurveTo(W * .5, y + (rnd() - .5) * 60 * k, W * (.7 + rnd() * .3), y + (rnd() - .5) * 40 * k); dx.stroke(); }
  fired = [false, false]; btns.forEach(b => b.classList.remove('fired')); say();
}
function hole(x, y, r, a = 1) {
  dx.globalCompositeOperation = 'destination-out';
  const g = dx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.7, `rgba(0,0,0,${a * .9})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  dx.fillStyle = g; dx.beginPath(); dx.arc(x, y, r, 0, 7); dx.fill();
}
function say() {
  const n = fired.filter(Boolean).length;
  status.innerHTML = n === 2 ? '<b>Both barrels.</b> Dust is gone.' : n === 1 ? 'One barrel down. One to go.' : 'Still dusty.';
}
function blast(side) {
  const x = W * (side ? .76 : .24), y = H * .58, R = Math.max(W * .36, H * .75);
  fired[side] = true; btns[side].classList.add('fired'); say();
  if (calm) { hole(x, y, R * 1.2); return; }
  for (let i = 0; i < 70; i++) {                            // dust flying off the paint
    const a = Math.random() * Math.PI * 2, v = (2 + Math.random() * 7) * (W / 700);
    parts.push({x, y, vx: Math.cos(a) * v + (side ? 2 : -2), vy: Math.sin(a) * v - 1.5, r: (2 + Math.random() * 5) * (W / 700), life: 1});
  }
  const t0 = performance.now();
  const grow = t => { const p = Math.min(1, (t - t0) / 650); hole(x, y, R * (.15 + p * 1.05), .35); if (p < 1) requestAnimationFrame(grow); else hole(x, y, R * 1.15); };
  requestAnimationFrame(grow);
  if (!anim) anim = requestAnimationFrame(tick);
}
function tick() {
  px.clearRect(0, 0, W, H);
  parts = parts.filter(p => p.life > 0);
  parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .08; p.vx *= .985; p.life -= .016;
    px.fillStyle = `rgba(200,178,138,${Math.max(0, p.life) * .8})`; px.beginPath(); px.arc(p.x, p.y, p.r * (1.6 - p.life * .6), 0, 7); px.fill(); });
  anim = parts.length ? requestAnimationFrame(tick) : 0;
}
btns.forEach(b => b.addEventListener('click', () => blast(+b.dataset.side)));
document.getElementById('again').addEventListener('click', () => { parts = []; px.clearRect(0, 0, W, H); dust(); });

let down = false;                                           // wipe with a finger or the mouse
const at = e => { const r = dc.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
dc.addEventListener('pointerdown', e => { down = true; dc.setPointerCapture(e.pointerId); const [x, y] = at(e); hole(x, y, W * .05); });
dc.addEventListener('pointermove', e => { if (down) { const [x, y] = at(e); hole(x, y, W * .05); } });
addEventListener('pointerup', () => { down = false; });

let lastW = 0;
new ResizeObserver(() => { const w = range.clientWidth; if (Math.abs(w - lastW) > 40) { lastW = w; dust(); } }).observe(range);
