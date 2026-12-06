'use strict';
// Header shade, call bar, round job photo that follows the mouse over the service rows, rows preselect the form.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => { hdr.classList.toggle('solid', scrollY > 10); if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7); }, {passive: true});
const svc = document.getElementById('svc');
document.querySelectorAll('.rows a').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));
const float = document.querySelector('.float');
if (float && matchMedia('(hover: hover)').matches && !reduce) {
  const img = float.querySelector('img'); let x = 0, y = 0, fx = 0, fy = 0, on = false;
  document.querySelectorAll('.rows li').forEach(li => {
    li.addEventListener('mouseenter', () => { if (!li.dataset.img) return; img.src = li.dataset.img; float.classList.add('on'); on = true; });
    li.addEventListener('mouseleave', () => { float.classList.remove('on'); on = false; });
  });
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
  (function loop() { fx += (x + 40 - fx) * .16; fy += (y - 120 - fy) * .16; float.style.transform = `translate(${fx}px, ${fy}px)`; requestAnimationFrame(loop); })();
}
