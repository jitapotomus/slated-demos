'use strict';
// Wood chips off every press, call bar, and the dead limbs you tap to cut over the roof.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.f button,.hdr-call,.callbar');
  if (!el || still) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 9; i++) {
    const c = document.createElement('i'), a = -Math.PI * Math.random(), d = 24 + Math.random() * 30;
    c.className = 'chip';
    c.style.left = (e.clientX - r.left) + 'px'; c.style.top = (e.clientY - r.top) + 'px';
    c.style.background = ['#e0b35a', '#c99a3f', '#8a5a2b', '#e8c88f'][i % 4];
    c.style.setProperty('--dx', Math.cos(a) * d + 'px'); c.style.setProperty('--dy', Math.sin(a) * d + 'px'); c.style.setProperty('--r', Math.random() * 400 + 'deg');
    el.appendChild(c); setTimeout(() => c.remove(), 650);
  }
});

const limbs = [...document.querySelectorAll('.dead')], count = document.getElementById('count');
const note = document.getElementById('dnote'), svc = document.getElementById('svc'), msg = document.getElementById('msg');
const lines = ['One down.', 'That one was right over the shingles.', 'Halfway there.', 'One more.', 'All the deadwood is down. The roof is clear.'];
limbs.forEach(g => {
  const stub = document.querySelector(`.stub[data-i="${g.dataset.i}"]`);
  g.style.transformOrigin = `${stub.getAttribute('cx') - 4}px ${stub.getAttribute('cy')}px`; // fall from the cut
  const cut = () => {
    if (g.classList.contains('down')) return;
    g.classList.add('down'); stub.classList.add('on');
    const n = document.querySelectorAll('.dead.down').length;
    count.textContent = n; note.textContent = lines[n - 1];
    if (n === limbs.length) {
      if (svc) svc.value = 'Deadwood removal';
      if (msg && !msg.value) msg.value = 'Dead limbs over the house.';
      note.textContent += ' Deadwood removal is in your request below.';
      setTimeout(() => { limbs.forEach(l => l.classList.remove('down')); document.querySelectorAll('.stub').forEach(s => s.classList.remove('on')); count.textContent = 0; note.textContent = 'They came back. Real ones do too: ask Bill to take a look.'; }, 6000);
    }
  };
  g.addEventListener('click', cut);
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cut(); } });
});
