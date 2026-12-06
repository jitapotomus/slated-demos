'use strict';
// Header shadow, call bar, the dusty photo you wipe clean (or auto-wipe), and the room chips.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const pane = document.querySelector('.pane'), cv = document.getElementById('grime'), ctx = cv.getContext('2d');
const say = document.getElementById('wsay'), auto = document.getElementById('auto'), autoT = document.getElementById('autoT');
let done = false, last = null, moves = 0;

function grime() {
  const r = pane.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  const w = cv.width, h = cv.height;
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(118,104,88,.86)'; ctx.fillRect(0, 0, w, h);
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280; // same smudges every time
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = rnd() > .5 ? 'rgba(90,76,60,.14)' : 'rgba(170,156,138,.13)';
    ctx.beginPath(); ctx.ellipse(rnd() * w, rnd() * h, 20 + rnd() * w * .12, 10 + rnd() * h * .08, rnd() * 3, 0, 7); ctx.fill();
  }
  ctx.fillStyle = 'rgba(60,50,40,.35)';
  for (let i = 0; i < 900; i++) ctx.fillRect(rnd() * w, rnd() * h, 2 * d, 2 * d);
}

function wipeTo(x, y) {
  const d = cv.width / cv.getBoundingClientRect().width, r = cv.width * .065;
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = r * 2; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo((last || [x, y])[0] * d, (last || [x, y])[1] * d); ctx.lineTo(x * d, y * d); ctx.stroke();
  last = [x, y];
  if (++moves % 12 === 0) check();
}

function check() {
  const {width: w, height: h} = cv, data = ctx.getImageData(0, 0, w, h).data;
  let clear = 0, all = 0;
  for (let y = 0; y < h; y += 12) for (let x = 0; x < w; x += 12) { all++; if (data[(y * w + x) * 4 + 3] < 40) clear++; }
  const share = clear / all;
  if (share > .6) finish();
  else if (share > .25) say.textContent = 'Keep going, it\'s coming up nicely.';
}

function finish() {
  if (done) return;
  done = true; pane.classList.add('done');
  say.textContent = 'Sparkling. That\'s what Wendy\'s does for your home.';
  autoT.textContent = 'Make it dusty again';
}

function pos(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
cv.addEventListener('pointerdown', e => { if (done) return; last = null; wipeTo(...pos(e)); cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => { if (!done && e.buttons) wipeTo(...pos(e)); });
cv.addEventListener('pointerup', () => { last = null; if (!done) check(); });
cv.addEventListener('pointercancel', () => { last = null; });

auto.addEventListener('click', () => {
  if (done) { // reset
    done = false; pane.classList.remove('done'); grime();
    say.textContent = 'Drag your finger or mouse across the photo to clean it.';
    autoT.textContent = 'Wipe it for me';
    return;
  }
  const r = cv.getBoundingClientRect(), rows = 5, t0 = performance.now(), T = 1600;
  last = null;
  (function step(now) {
    const t = Math.min(1, (now - t0) / T), row = Math.min(rows - 1, Math.floor(t * rows)), f = t * rows - row;
    const x = (row % 2 ? 1 - f : f) * r.width, y = (row + .5) / rows * r.height;
    wipeTo(x, y);
    if (t < 1 && !done) requestAnimationFrame(step); else finish();
  })(t0);
});
grime();
let rw = innerWidth;
addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; if (!done) grime(); } });

// room chips -> one line at the top of the message
const msg = document.getElementById('msg'), csay = document.getElementById('csay'), picked = [];
document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
  const on = c.getAttribute('aria-pressed') !== 'true';
  c.setAttribute('aria-pressed', String(on));
  const i = picked.indexOf(c.textContent); on ? picked.push(c.textContent) : picked.splice(i, 1);
  const rest = msg.value.replace(/^Clean: .*?\.\n?/, '');
  msg.value = picked.length ? `Clean: ${picked.join(', ')}.` + (rest ? '\n' + rest : '') : rest;
  csay.textContent = picked.length ? `${picked.length} picked. They're in your request below.` : '';
}));
