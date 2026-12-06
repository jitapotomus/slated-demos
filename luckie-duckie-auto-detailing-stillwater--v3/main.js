'use strict';
// Header shadow, call bar, the car wash (scroll drives their duck car through the suds: muddy in, sparkling out), and bubbles on every button press.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const lane = document.getElementById('lane'), car = document.getElementById('car');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ticking = false;

function frame() {
  ticking = false;
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = lane.getBoundingClientRect(), w = lane.offsetWidth, cw = car.offsetWidth;
  // 0 when the lane is low on the screen, past the arch at mid-screen, 1 near the top
  const t = calm ? 1 : Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (innerHeight * .8)));
  const x = -cw + t * (w + cw * .15);
  car.style.transform = `translateX(${x.toFixed(1)}px)`;
  car.classList.toggle('clean', x + cw * .55 > w / 2);
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
addEventListener('resize', frame);
frame();

if (!calm) document.querySelectorAll('.pop, .hdr-call').forEach(el => el.addEventListener('pointerdown', e => {
  for (let i = 0; i < 6; i++) {
    const b = document.createElement('span');
    b.className = 'bub';
    b.style.left = `${e.clientX + (Math.random() - .5) * 40}px`;
    b.style.top = `${e.clientY + (Math.random() - .5) * 16}px`;
    b.style.setProperty('--s', `${10 + Math.random() * 16}px`);
    b.style.setProperty('--dx', `${(Math.random() - .5) * 60}px`);
    b.style.animationDelay = `${i * 30}ms`;
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 1000);
  }
}));
