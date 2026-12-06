'use strict';
// Header shade, call bar, mountain ranges that slide at different speeds as you scroll, picks preselect the form.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
const ranges = [...document.querySelectorAll('.ranges .r')];
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('solid', y > 10);
  if (bar) bar.classList.toggle('on', y > innerHeight * .7);
  if (!reduce && y < innerHeight * 1.5) ranges.forEach((r, i) => r.style.transform = `translate3d(${-(y * (0.06 + i * 0.05)).toFixed(1)}px, ${(y * (0.12 - i * 0.04)).toFixed(1)}px, 0)`);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const svc = document.getElementById('svc');
document.querySelectorAll('.pick').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
