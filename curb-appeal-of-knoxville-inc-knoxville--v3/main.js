'use strict';
// Header shade, call bar, service rows preselect the form, and the drag-to-wash panel (one gentle sweep on first view).
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const svc = document.getElementById('svc');
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
const washer = document.getElementById('washer');
if (washer) {
  const range = washer.querySelector('input');
  const set = v => { washer.style.setProperty('--x', v + '%'); range.value = v; };
  let touched = false;
  range.addEventListener('input', () => { touched = true; set(+range.value); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // sweep 18% -> 62% once, like a first pass of the wand; stops if the visitor grabs it
    let t0 = 0;
    const step = t => { if (touched) return; t0 = t0 || t; const p = Math.min(1, (t - t0) / 1800);
      set(18 + 44 * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    setTimeout(() => requestAnimationFrame(step), 600);
  }
}
