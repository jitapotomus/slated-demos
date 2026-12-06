'use strict';
// Header shadow, phone call bar, the garage row that slides sideways on desktop scroll, and picking a vehicle.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const bays = document.getElementById('bays'), pin = bays.querySelector('.bays-pin'), track = document.getElementById('track');
const wide = matchMedia('(min-width: 901px)'), reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let extra = 0;
function size() {
  // the section gets taller by exactly how far the row must slide, so the slide ends as the row leaves
  extra = wide.matches && !reduced ? Math.max(0, track.scrollWidth - innerWidth) : 0;
  bays.classList.toggle('pinned', extra > 0);
  bays.style.height = extra ? `${pin.offsetHeight + extra}px` : '';
  if (!extra) track.style.transform = '';
  onScroll();
}
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (!extra) return;
  const p = Math.min(1, Math.max(0, -bays.getBoundingClientRect().top / extra));
  track.style.transform = `translateX(${-p * extra}px)`;
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', size);
addEventListener('load', size);
size();

const sel = document.getElementById('svcSel'), said = document.getElementById('said');
document.querySelectorAll('.bay').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.bay').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  sel.value = b.dataset.v;
  said.textContent = `Picked: ${b.dataset.v}. It's in your request below.`;
}));
document.querySelectorAll('.bay').forEach(b => b.setAttribute('aria-pressed', 'false'));
