'use strict';
// Header shadow + call bar, and the crane pick: as the "Some trees need a lift" section scrolls past, the boom
// telescopes over the oak, the hook drops, the top section lifts free, swings over and is set down by the truck.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const $ = id => document.getElementById(id);
const lift = $('lift'), piece = $('piece'), b1 = $('boom1'), b2 = $('boom2'), cable = $('cable'), hook = $('crane-hook');
const steps = [...document.querySelectorAll('.steps span')];
const P = [770, 410], BASE = 230;                        // boom pivot on the turret, length of the fixed boom section
const T0 = [196, 40], T1 = [520, 92];                     // boom tip over the piece, boom tip over the drop spot
const lerp = (a, b, t) => a + (b - a) * t, clamp = t => Math.max(0, Math.min(1, t));
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const span = (p, a, b) => ease(clamp((p - a) / (b - a)));

function draw(p) {
  // 0-.25 hook drops to the piece, .25-.45 lifts it, .45-.8 swings it over, .8-1 sets it down
  const move = span(p, .45, .8);
  const tip = [lerp(T0[0], T1[0], move), lerp(T0[1], T1[1], move)];
  let c = lerp(20, 110, span(p, 0, .25));
  if (p > .25) c = lerp(110, 60, span(p, .25, .45));
  if (p > .8) c = lerp(60, 314, span(p, .8, 1));
  const hy = tip[1] + c, picked = p > .25;
  const dx = tip[0] - P[0], dy = tip[1] - P[1], len = Math.hypot(dx, dy);
  const mid = [P[0] + dx / len * BASE, P[1] + dy / len * BASE];
  b1.setAttribute('x2', mid[0].toFixed(1)); b1.setAttribute('y2', mid[1].toFixed(1));
  b2.setAttribute('x1', mid[0].toFixed(1)); b2.setAttribute('y1', mid[1].toFixed(1));
  b2.setAttribute('x2', tip[0].toFixed(1)); b2.setAttribute('y2', tip[1].toFixed(1));
  cable.setAttribute('x1', tip[0].toFixed(1)); cable.setAttribute('y1', tip[1].toFixed(1));
  cable.setAttribute('x2', tip[0].toFixed(1)); cable.setAttribute('y2', (hy - 8).toFixed(1));
  hook.setAttribute('transform', `translate(${(tip[0] - 12).toFixed(1)} ${(hy - 30).toFixed(1)}) scale(.75)`);
  piece.setAttribute('transform', picked ? `translate(${tip[0].toFixed(1)} ${hy.toFixed(1)})` : 'translate(196 150)');
  const k = p < .25 ? 0 : p < .8 ? 1 : 2;
  steps.forEach((s, i) => s.classList.toggle('on', i === k));
}

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (calm) return;
  const r = lift.getBoundingClientRect();
  draw(clamp(-r.top / (r.height - innerHeight)));
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', onScroll);
if (calm) draw(.6); else onScroll();
