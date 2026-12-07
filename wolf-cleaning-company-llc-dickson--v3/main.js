'use strict';
// Header shadow, call bar, the moon that fills as chores are picked, and a spray puff on every press.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.puff');
  if (!el || still) return;
  const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  for (let i = 0; i < 7; i++) {
    const m = document.createElement('span'), a = Math.random() * Math.PI * 2, d = 18 + Math.random() * 26;
    m.className = 'mist';
    m.style.cssText = `left:${x - 3}px;top:${y - 3}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
    el.appendChild(m);
    setTimeout(() => m.remove(), 600);
  }
});

// moon: dark disc slides off as picks go up; 5 picks = full moon, the wolf howls
const shade = document.getElementById('shade'), sky = document.querySelector('.sky'), say = document.getElementById('msay');
const msg = document.getElementById('msg'), picked = [], FULL = 5;
const lines = ['Tap what needs cleaning. Every pick fills the moon a little.', 'A sliver. Keep going.', 'Getting brighter.', 'Half a moon.', 'Almost full.'];
function moon() {
  const f = Math.max(.1, Math.min(picked.length / FULL, 1));
  shade.style.transform = `translateX(${(f * 164).toFixed(1)}px)`;
  sky.classList.toggle('full', f >= 1);
  say.textContent = f >= 1 ? `Full moon. Now that's worth a howl. Your ${picked.length} picks are in the request below.` : lines[picked.length];
}
document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
  const on = c.getAttribute('aria-pressed') !== 'true', t = c.textContent.trim();
  c.setAttribute('aria-pressed', String(on));
  on ? picked.push(t) : picked.splice(picked.indexOf(t), 1);
  const rest = msg.value.replace(/^Clean: .*?\.\n?/, '');
  msg.value = picked.length ? `Clean: ${picked.join(', ')}.` + (rest ? '\n' + rest : '') : rest;
  moon();
}));
document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
moon();
