'use strict';
// Call bar, grass clippings on every press, and the lawn that grows while you read until you "Let us mow".
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.mow,.f button,.hdr-call,.callbar');
  if (!el || still) return;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const c = document.createElement('i'), a = -Math.PI * Math.random(), d = 20 + Math.random() * 30;
    c.className = 'clip';
    c.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--r:${Math.random() * 360}deg`;
    el.appendChild(c); setTimeout(() => c.remove(), 650);
  }
});

const field = document.getElementById('field'), cv = document.getElementById('grass'), ctx = cv.getContext('2d');
const mower = document.getElementById('mwr'), btn = document.getElementById('mow'), mowT = document.getElementById('mowT'), hgt = document.getElementById('hgt');
let W = 0, H = 0, dpr = 1, blades = [], growth = .45, mowing = false, mowX = -1, stripes = false, visible = false, last = 0, raf = 0;

function build() {
  const r = field.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
  W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  let s = 5; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  blades = [];
  for (let x = 0; x < W; x += 3.2) blades.push({x: x + rnd() * 3, h: .55 + rnd() * .45, lean: (rnd() - .5) * .5, ph: rnd() * 6.3, shade: rnd(), cut: 0});
}
function draw(t) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#1f8a16'; ctx.fillRect(0, H - 26, W, 26);
  const sx = mowing ? mowX : (stripes ? W : 0); // mowed stripes trail the mower
  for (let x = 0; x < sx; x += 70) { ctx.fillStyle = (x / 70) % 2 ? '#1f8a16' : '#34b927'; ctx.fillRect(x, H - 26, Math.min(70, sx - x), 26); }
  const maxH = H - 30;
  for (const b of blades) {
    const g = b.cut ? Math.min(growth, b.cut) : growth;
    const len = 10 + (maxH - 10) * g * b.h, sway = Math.sin(t / 900 + b.ph) * 3 * g + b.lean * len * .25;
    ctx.strokeStyle = b.shade > .66 ? '#2fe21f' : b.shade > .33 ? '#27c41a' : '#1fa514';
    ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(b.x, H - 20); ctx.quadraticCurveTo(b.x + sway * .3, H - 20 - len * .6, b.x + sway, H - 20 - len); ctx.stroke();
  }
}
function inches() { return (2 + growth * 6).toFixed(1) + ' in'; }
function tick(t) {
  const dt = Math.min(64, t - (last || t)); last = t;
  if (!mowing && !still) growth = Math.min(1, growth + dt / 45000); // full height in ~45 s
  if (mowing) {
    mowX += dt * W / 1700;
    mower.style.transform = `translateX(${mowX - 60}px)`;
    for (const b of blades) if (b.x < mowX) b.cut = .02;
    if (mowX > W + 140) { mowing = false; growth = .02; blades.forEach(b => b.cut = 0); stripes = true; btn.disabled = false; mowT.textContent = 'Let us mow'; }
  }
  if (!mowing) blades.forEach(b => b.cut = 0);
  hgt.textContent = mowing ? '2.0 in' : inches();
  draw(t);
  raf = visible ? requestAnimationFrame(tick) : 0;
}
btn.addEventListener('click', () => {
  if (mowing) return;
  if (still) { growth = .02; stripes = true; draw(0); hgt.textContent = inches(); return; }
  mowing = true; mowX = -80; btn.disabled = true; mowT.textContent = 'Mowing...';
  const s = document.getElementById('svc'); if (s) s.value = 'Mowing';
});
build(); draw(0);
new IntersectionObserver(es => es.forEach(e => {
  visible = e.isIntersecting;
  if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); }
})).observe(field);
let rw = innerWidth;
addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; build(); draw(0); } });
