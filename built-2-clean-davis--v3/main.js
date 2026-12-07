'use strict';
// Call bar, and "Hold to polish": while held, their red DA polisher works a hazy panel back to gloss.
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});

const panel = document.getElementById('panel'), cv = document.getElementById('haze'), ctx = cv.getContext('2d');
const img = document.getElementById('pimg'), dap = document.getElementById('pol'), hold = document.getElementById('hold');
const hbar = document.getElementById('hbar'), ht = document.getElementById('ht'), pctEl = document.getElementById('pct'), say = document.getElementById('psay');
const SRC = {car: ['img/det-redpaint.jpg', 'Glossy red car paint', 'rgba(214,206,196,.66)'], boat: ['img/det-boattrailer.jpg', 'A fiberglass boat on a trailer', 'rgba(238,236,230,.72)']};
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let kind = 'car', holding = false, done = false, t = 0, frames = 0, share = 0, raf = 0;

function haze() {
  const r = panel.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  const w = cv.width, h = cv.height;
  ctx.globalCompositeOperation = 'source-over'; cv.style.opacity = 1;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = SRC[kind][2]; ctx.fillRect(0, 0, w, h);
  let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = d;
  for (let i = 0; i < 160; i++) { // swirl marks: short arcs around random centers
    const cx = rnd() * w, cy = rnd() * h, rad = 20 + rnd() * w * .18, a = rnd() * 6.3;
    ctx.beginPath(); ctx.arc(cx, cy, rad, a, a + .4 + rnd() * .9); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(120,110,100,.18)';
  for (let i = 0; i < 700; i++) ctx.fillRect(rnd() * w, rnd() * h, 1.5 * d, 1.5 * d);
}

// serpentine path over the panel; t runs 0..1
function at(tt) {
  const rows = 5, row = Math.min(rows - 1, Math.floor(tt * rows)), f = tt * rows - row;
  return [.1 + .8 * (row % 2 ? 1 - f : f), (row + .5) / rows];
}
function place(x, y) {
  const r = panel.getBoundingClientRect(), dw = dap.getBoundingClientRect().width, dh = dw * .75;
  dap.style.transform = `translate(${x * r.width - dw * .775}px,${y * r.height - dh * .5}px)`;
}
function cut(x, y) {
  const w = cv.width, h = cv.height, rad = w * .085;
  const g = ctx.createRadialGradient(x * w, y * h, rad * .3, x * w, y * h, rad);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x * w, y * h, rad, 0, 7); ctx.fill();
}
function measure() {
  const {width: w, height: h} = cv, data = ctx.getImageData(0, 0, w, h).data;
  let clear = 0, all = 0;
  for (let y = 0; y < h; y += 14) for (let x = 0; x < w; x += 14) { all++; if (data[(y * w + x) * 4 + 3] < 60) clear++; }
  share = clear / all;
  const p = Math.min(100, Math.round(share / .85 * 100));
  pctEl.textContent = p + '%'; hbar.style.width = p + '%';
  if (p >= 100) finish();
  else if (p > 50) say.textContent = 'See the reflection coming back? Keep holding.';
  else if (p > 10) say.textContent = 'Working out the haze and swirls...';
}
function finish() {
  done = true; holding = false; hold.classList.remove('on');
  cv.style.transition = 'opacity .5s'; cv.style.opacity = 0;
  pctEl.textContent = '100%'; hbar.style.width = '100%';
  ht.textContent = 'Do it again';
  say.textContent = kind === 'car' ? 'Corrected. Want it to stay that way? Ask about a ceramic coating.' : 'Gelcoat back to a shine. Ask Built 2 Clean about protecting it.';
  document.getElementById('svc').value = kind === 'car' ? 'Paint correction' : 'Gelcoat correction (boat)';
}
function loop(now) {
  if (!holding) return;
  t = Math.min(1, t + (still ? .02 : .0042));
  const [x, y] = at(t), j = now / 60; // small orbit, like a dual-action pad
  const ox = x + Math.cos(j) * .012, oy = y + Math.sin(j) * .018;
  place(ox, oy); cut(ox, oy);
  if (++frames % 10 === 0) measure();
  if (t >= 1 && !done) measure();
  if (t >= 1 && !done) { t = 0; } // keep going over it until it reads clear
  if (!done) raf = requestAnimationFrame(loop);
}
function start(e) {
  if (e) e.preventDefault();
  if (done) { reset(); return; }
  if (holding) return;
  holding = true; hold.classList.add('on'); dap.classList.remove('idle'); ht.textContent = 'Polishing...';
  raf = requestAnimationFrame(loop);
}
function stop() {
  if (!holding) return;
  holding = false; hold.classList.remove('on'); dap.classList.add('idle'); cancelAnimationFrame(raf);
  if (!done) { ht.textContent = 'Hold to keep going'; measure(); }
}
function reset() {
  done = false; t = 0; share = 0; cv.style.transition = 'none';
  haze(); place(.55, .55); pctEl.textContent = '0%'; hbar.style.width = '0';
  ht.textContent = 'Hold to polish'; say.textContent = 'Press and hold. Let go to stop.';
}
[hold, panel].forEach(el => {
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointerup', stop);
  el.addEventListener('pointerleave', stop);
  el.addEventListener('pointercancel', stop);
});
hold.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
hold.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); });
hold.addEventListener('contextmenu', e => e.preventDefault());

document.querySelectorAll('.sw').forEach(b => b.addEventListener('click', () => {
  kind = b.dataset.k;
  document.querySelectorAll('.sw').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
  img.src = SRC[kind][0]; img.alt = SRC[kind][1]; img.classList.toggle('zoom', kind === 'boat');
  reset();
}));
dap.classList.add('idle');
reset();
let rw = innerWidth;
addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; reset(); } });
