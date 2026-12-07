'use strict';
// Two rings on every press (the two B's), call bar, and the drag-to-edge lawn with 'Blow it off'.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.f button,.blow,.hdr-call,.callbar');
  if (!el || still || el.disabled) return;
  const r = el.getBoundingClientRect();
  ['', ' b2'].forEach(c => {
    const i = document.createElement('i'); i.className = 'ring' + c;
    i.style.left = (e.clientX - r.left) + 'px'; i.style.top = (e.clientY - r.top) + 'px';
    el.appendChild(i); setTimeout(() => i.remove(), 700);
  });
});

const cv = document.getElementById('edger'), ctx = cv.getContext('2d');
const pct = document.getElementById('pct'), fill = document.getElementById('fill'), blow = document.getElementById('blow');
const note = document.getElementById('enote'), hint = document.getElementById('hint');
let W, H, edgeY, dpr, lawn, tufts = [], clips = [], down = false, blowing = false, raf = 0;
let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

function build() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight; edgeY = Math.round(H * .52);
  cv.width = W * dpr; cv.height = H * dpr;
  seed = 11;
  lawn = document.createElement('canvas'); lawn.width = W * dpr; lawn.height = H * dpr;
  const l = lawn.getContext('2d'); l.scale(dpr, dpr);
  l.fillStyle = '#3f9a2f'; l.fillRect(0, 0, W, edgeY);
  for (let i = 0; i < W * edgeY / 26; i++) { // short lawn texture
    const x = rnd() * W, y = rnd() * edgeY, h = 5 + rnd() * 9;
    l.strokeStyle = ['#2f8a24', '#4bb03a', '#58bd44', '#36932a'][i % 4]; l.lineWidth = 1.6;
    l.beginPath(); l.moveTo(x, y); l.lineTo(x + (rnd() - .5) * 4, y - h); l.stroke();
  }
  l.fillStyle = '#b9bcbf'; l.fillRect(0, edgeY, W, H - edgeY); // sidewalk
  l.fillStyle = '#a7aaae';
  for (let i = 0; i < W * (H - edgeY) / 60; i++) l.fillRect(rnd() * W, edgeY + rnd() * (H - edgeY), 2, 2);
  l.strokeStyle = '#9a9ea3'; l.lineWidth = 2;
  for (let x = 160; x < W; x += 220) { l.beginPath(); l.moveTo(x, edgeY); l.lineTo(x, H); l.stroke(); }
  tufts = [];
  for (let x = 2; x < W; x += 4) tufts.push({x, len: 14 + rnd() * 34, lean: (rnd() - .5) * 16, shade: rnd(), cut: false});
  clips = [];
  update();
}
function draw() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.drawImage(lawn, 0, 0, W, H);
  ctx.lineCap = 'round';
  for (const t of tufts) {
    if (t.cut) { ctx.fillStyle = '#5b4a35'; ctx.fillRect(t.x - 2, edgeY - 3, 4, 4); continue; } // clean cut line
    ctx.strokeStyle = t.shade > .5 ? '#3c9a2d' : '#55b942'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(t.x, edgeY - 12);
    ctx.quadraticCurveTo(t.x + t.lean * .3, edgeY + t.len * .4, t.x + t.lean, edgeY + t.len - 12); ctx.stroke();
  }
  for (const c of clips) {
    ctx.globalAlpha = c.a; ctx.strokeStyle = c.col; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + Math.cos(c.r) * 6, c.y + Math.sin(c.r) * 6); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function update() {
  const n = tufts.filter(t => t.cut).length / tufts.length, p = Math.round(n * 100);
  pct.textContent = p + '%'; fill.style.width = p + '%';
  if (n >= .9 && blow.disabled && !blowing && clips.length) { blow.disabled = false; note.textContent = 'Clean line. Now blow the clippings off the walk.'; }
  draw();
}
function cutAt(e) {
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (Math.abs(y - edgeY) > H * .45) return;
  let hit = false;
  for (const t of tufts) if (!t.cut && Math.abs(t.x - x) < 18) {
    t.cut = true; hit = true;
    for (let k = 0; k < 2; k++) clips.push({x: t.x + (rnd() - .5) * 30, y: edgeY + 8 + rnd() * (H - edgeY - 16), r: rnd() * 6.3, a: 1, col: rnd() > .5 ? '#3c9a2d' : '#6cc456', vx: 0});
  }
  if (hit) { hint.classList.add('gone'); update(); }
}
cv.addEventListener('pointerdown', e => { down = true; cutAt(e); });
cv.addEventListener('pointermove', e => { if (down || e.pointerType === 'touch') cutAt(e); });
addEventListener('pointerup', () => { down = false; });
cv.addEventListener('pointercancel', () => { down = false; });

blow.addEventListener('click', () => {
  if (blowing) return;
  blowing = true; blow.disabled = true;
  if (still) { clips = []; finish(); return; }
  clips.forEach(c => { c.vx = 3 + rnd() * 6; c.vy = (rnd() - .6) * 2; });
  const step = () => {
    clips.forEach(c => { c.x += c.vx; c.y += c.vy; c.vx *= 1.04; c.r += .3; c.a = Math.max(0, c.a - .012); });
    clips = clips.filter(c => c.x < W + 20 && c.a > 0);
    draw();
    if (clips.length) raf = requestAnimationFrame(step); else finish();
  };
  raf = requestAnimationFrame(step);
});
function finish() {
  draw(); blowing = false;
  note.textContent = 'Mowed, edged, blown clean. Want yours done? Ask below.';
  setTimeout(() => { tufts.forEach(t => { t.cut = false; }); hint.classList.remove('gone'); note.textContent = 'It grew back. Try again, or ask B&B to do it for real.'; update(); }, 4000);
}
build();
let rw = innerWidth;
addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; cancelAnimationFrame(raf); blowing = false; build(); } });
