'use strict';
// Call bar + "The rain test": drops spread flat on the bare half and bead up / roll off on the coated half.
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => { if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7); }, {passive: true});

const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, H = 0, films = [], beads = [], rainUntil = 0, visible = false, running = false, lastDrop = 0;

function size() {
  const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
  W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}
const rnd = (a, b) => a + Math.random() * (b - a);

function drop(x, y) {
  const r = rnd(3, 7.5);
  if (x < W / 2) {
    // bare paint: water wets out into a flat, lumpy smear that stays
    const blobs = Array.from({length: 4}, () => [rnd(-r, r) * 1.2, rnd(-r, r) * .8, rnd(.8, 1.5)]);
    films.push({x, y, r, t: 0, blobs});
    if (films.length > 160) films.shift();
  } else {
    beads.push({x, y, r: r * .8, t: 0, hold: rnd(250, 1100), vy: 0, vx: rnd(-.15, .15)});
    if (beads.length > 220) beads.shift();
  }
  if (!running && visible) loop();
}

function paint() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2a2d33'); g.addColorStop(1, '#131417');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // one soft showroom reflection across the panel
  const s = ctx.createLinearGradient(0, H * .15, W, H * .55);
  s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(.5, 'rgba(255,255,255,.07)'); s.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = s; ctx.fillRect(0, 0, W, H);
  // the coated half is a touch glossier
  ctx.fillStyle = 'rgba(255,255,255,.025)'; ctx.fillRect(W / 2, 0, W / 2, H);
  ctx.fillStyle = '#c9cbcf'; ctx.fillRect(W / 2 - 1, 0, 2, H);
}
function draw() {
  paint();
  for (const f of films) {
    const k = Math.min(f.t / 450, 1), sc = 1 + k * 1.6;
    ctx.fillStyle = `rgba(150,190,210,${.16 + (1 - k) * .3})`;
    for (const [dx, dy, m] of f.blobs) { ctx.beginPath(); ctx.ellipse(f.x + dx * sc, f.y + dy * sc, f.r * m * sc, f.r * m * sc * .62, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  for (const b of beads) {
    const k = Math.min(b.t / 180, 1), r = b.r * (1.5 - k * .5);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(b.x + r * .25, b.y + r * .35, r, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createRadialGradient(b.x - r * .3, b.y - r * .35, r * .1, b.x, b.y, r);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.35, 'rgba(111,208,242,.55)'); g.addColorStop(1, 'rgba(60,110,140,.35)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, Math.PI * 2); ctx.fill();
  }
}
let prev = 0;
function loop(now = performance.now()) {
  running = true;
  const dt = Math.min(now - (prev || now), 40); prev = now;
  if (now < rainUntil && now - lastDrop > 30) { lastDrop = now; for (let i = 0; i < 2; i++) drop(rnd(0, W), rnd(0, H * .9)); }
  films.forEach(f => { f.t += dt; });
  beads.forEach(b => {
    b.t += dt;
    if (b.t > b.hold) { b.vy += .0009 * dt * (8 / b.r); b.y += b.vy * dt; b.x += b.vx; }
  });
  beads = beads.filter(b => b.y - b.r < H && b.x > W / 2);
  draw();
  const busy = now < rainUntil || beads.length || films.some(f => f.t < 450);
  if (busy && visible) requestAnimationFrame(loop); else { running = false; prev = 0; }
}
function rain(ms) { if (still) { for (let i = 0; i < 60; i++) drop(rnd(0, W), rnd(0, H)); draw(); return; } rainUntil = performance.now() + ms; if (!running) loop(); }

// tap or drag to drop water
let down = false, lastP = 0;
const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); drop(...at(e)); });
cv.addEventListener('pointermove', e => { if (down && performance.now() - lastP > 35) { lastP = performance.now(); drop(...at(e)); } });
cv.addEventListener('pointerup', () => { down = false; });
cv.addEventListener('pointercancel', () => { down = false; });

document.getElementById('rainBtn').addEventListener('click', () => rain(2600));
document.getElementById('wipeBtn').addEventListener('click', () => { films = []; beads = []; rainUntil = 0; draw(); });

let first = true;
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  if (visible && first) { first = false; rain(3500); } else if (visible && !running) loop();
}, {threshold: .4}).observe(cv);
addEventListener('resize', size); size();
// start with some water already on the panel so it never looks empty (beads wait until the panel is in view)
for (let i = 0; i < 26; i++) { drop(rnd(10, W / 2 - 10), rnd(30, H - 20)); drop(rnd(W / 2 + 10, W - 10), rnd(30, H - 20)); }
films.forEach(f => { f.t = 450; }); beads.forEach(b => { b.t = 200; b.hold += 1500; }); draw();
