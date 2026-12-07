'use strict';
// Checker sweep on every press, finish-line strips slide with scroll, call bar, and the decade plates that roll in each era's car.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.querySelector('.callbar'), fins = [document.getElementById('fin1'), document.getElementById('fin2')];
addEventListener('scroll', () => {
  bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (!still) fins.forEach((f, i) => { f.style.transform = `translateX(${(scrollY / 3 * (i ? -1 : 1)) % 56}px)`; });
}, {passive: true});

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.f button,.plates button,.hdr-call,.callbar');
  if (!el || still) return;
  el.classList.remove('flag'); void el.offsetWidth; el.classList.add('flag');
  setTimeout(() => el.classList.remove('flag'), 480);
});

const cars = [...document.querySelectorAll('.car')], big = document.getElementById('big');
const note = document.getElementById('ynote'), msg = document.getElementById('msg');
document.getElementById('plates').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
  document.querySelectorAll('#plates button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const next = cars[+b.dataset.era];
  cars.forEach(c => { if (c.classList.contains('on')) { c.classList.remove('on'); c.classList.add('out'); } });
  // park the new car off to the left without animating, then roll it in
  next.classList.remove('out'); next.style.transition = 'none'; void next.getBoundingClientRect(); next.style.transition = '';
  requestAnimationFrame(() => next.classList.add('on'));
  setTimeout(() => cars.forEach(c => c.classList.remove('out')), 600);
  big.textContent = b.lastChild.textContent;
  const line = `My car is from the ${b.dataset.dec}.`;
  if (msg) { const rest = msg.value.replace(/^My car is from the [^.]+\.\s*/, ''); msg.value = rest ? line + ' ' + rest : line; }
  note.textContent = `"${line}" is in your request below.`;
});
