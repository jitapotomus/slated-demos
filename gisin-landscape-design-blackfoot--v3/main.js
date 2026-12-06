'use strict';
// Header line, call bar, and "Dig in": the shovel from their logo follows the scroll down the list; each group it reaches lights up.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const track = document.querySelector('.track'), digger = document.getElementById('digger');
const rows = [...document.querySelectorAll('#rows li')], stage = [...document.querySelectorAll('.stage img')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ticking = false;

function frame() {
  ticking = false;
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const line = innerHeight * .62;  // the blade tip rides this line of the screen
  const t = track.getBoundingClientRect(), h = digger.getBoundingClientRect().height;
  const y = Math.max(0, Math.min(t.height - h, line - t.top - h));
  if (!calm) digger.style.transform = `translateY(${y}px)`;
  let active = 0;
  rows.forEach((r, i) => { if (r.getBoundingClientRect().top < line) active = i; });
  rows.forEach((r, i) => r.classList.toggle('on', calm || i <= active && rows[0].getBoundingClientRect().top < line + 40));
  stage.forEach((img, i) => img.classList.toggle('on', i === active));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
addEventListener('resize', frame);
frame();
requestAnimationFrame(() => document.querySelector('.spade-photo').classList.add('in'));
