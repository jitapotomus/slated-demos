'use strict';
// Header call bar, a ripple on every press, and the drawn pump truck whose boom reaches the picked pour.
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.hdr-call,.btn,.pk,.f button,.callbar');
  if (!el) return;
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, s = document.createElement('span');
  s.className = 'ripple';
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  el.appendChild(s); setTimeout(() => s.remove(), 520);
});

// boom: 3 sections from the turret B; s3 points down-right at a set angle, s1+s2 solved with 2-link IK
const B = [204, 214], L = 190, T3 = .3;
const TARGETS = [
  {tip: [285, 196], name: 'Driveway', say: 'Driveway: close to the street, the boom barely has to stretch.', svc: 'Driveway'},
  {tip: [585, 150], name: 'Backyard', say: 'Backyard: up and over the house, no wheelbarrows across the lawn.', svc: 'Backyard slab or patio'},
  {tip: [735, 150], name: 'Way back', say: 'Way back past the fence: the boom carries it the whole way.', svc: 'Way back, past a fence or house'}
];
const STOW = [Math.PI + .06, 0.02, Math.PI - .02];
const $ = id => document.getElementById(id);
const segs = [['s1', 's1i'], ['s2', 's2i'], ['s3', 's3i']].map(p => p.map($));
const hose = $('hose'), legs = $('legs'), fills = document.querySelectorAll('.fill'), say = $('rsay'), svc = $('svc');
let ang = STOW.slice(), cur = -1, anim = 0;

function solve(tip) {
  const q = [tip[0] - L * Math.cos(T3), tip[1] - L * Math.sin(T3)];
  const dx = q[0] - B[0], dy = q[1] - B[1], d = Math.min(Math.hypot(dx, dy), 2 * L - 1);
  const phi = Math.atan2(dy, dx), al = Math.acos(d / (2 * L));
  let best = null;
  for (const a1 of [phi - al, phi + al]) { // keep the elbow up
    const j = [B[0] + L * Math.cos(a1), B[1] + L * Math.sin(a1)];
    if (!best || j[1] < best.j[1]) best = {a1, j};
  }
  return [best.a1, Math.atan2(q[1] - best.j[1], q[0] - best.j[0]), T3];
}
function draw(a, hoseTo) {
  let p = B;
  a.forEach((t, i) => {
    const n = [p[0] + L * Math.cos(t), p[1] + L * Math.sin(t)];
    segs[i].forEach(s => { s.setAttribute('x1', p[0]); s.setAttribute('y1', p[1]); s.setAttribute('x2', n[0]); s.setAttribute('y2', n[1]); });
    p = n;
  });
  hose.setAttribute('x1', p[0]); hose.setAttribute('y1', p[1]); hose.setAttribute('x2', p[0]); hose.setAttribute('y2', p[1] + (hoseTo || 0));
  return p;
}
const wrap = d => Math.atan2(Math.sin(d), Math.cos(d));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function go(i) {
  const to = solve(TARGETS[i].tip), from = ang.slice(), t0 = performance.now(), T = still ? 1 : 1300;
  fills.forEach(f => f.classList.remove('on'));
  legs.classList.add('down');
  say.textContent = 'Setting the outriggers and unfolding the boom...';
  cancelAnimationFrame(anim);
  const step = now => {
    const k = Math.min(1, (now - t0) / T), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    ang = from.map((f, j) => f + wrap(to[j] - f) * e);
    const tip = draw(ang, 0);
    if (k < 1) { anim = requestAnimationFrame(step); return; }
    const drop = 288 - tip[1], h0 = performance.now();
    const hstep = now2 => {
      const h = Math.min(1, (now2 - h0) / (still ? 1 : 450));
      draw(ang, drop * h);
      if (h < 1) anim = requestAnimationFrame(hstep);
      else { fills[i].classList.add('on'); say.textContent = TARGETS[i].say; }
    };
    anim = requestAnimationFrame(hstep);
  };
  anim = requestAnimationFrame(step);
}

document.querySelectorAll('.pk').forEach(b => {
  b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => {
    const i = +b.dataset.t;
    document.querySelectorAll('.pk').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    if (svc) svc.value = TARGETS[i].svc;
    cur = i; go(i);
  });
});
draw(ang, 0);
