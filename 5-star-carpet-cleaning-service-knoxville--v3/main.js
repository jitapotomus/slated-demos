'use strict';
// Header shade, call bar, picks preselect the form, and the carpet band: drag to leave fresh vacuum lines.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const svc = document.getElementById('svc');
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { if (svc) svc.value = a.dataset.svc; }));

const cv = document.getElementById('carpet');
if (cv && cv.getContext) {
  const ctx = cv.getContext('2d'), band = cv.parentElement, W = 64; // W = width of one vacuum pass in px
  let dpr = 1, last = null, pass = 0;
  function base() { // carpet pile: oatmeal with fine speckle
    const r = band.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#e4d7c3'; ctx.fillRect(0, 0, r.width, r.height);
    for (let i = 0; i < r.width * r.height / 14; i++) {
      ctx.fillStyle = Math.random() < .5 ? 'rgba(120,95,60,.12)' : 'rgba(255,255,255,.18)';
      ctx.fillRect(Math.random() * r.width, Math.random() * r.height, 1.2, 1.2);
    }
  }
  function stroke(a, b, light) { // one pass: a lighter (or darker) band with pile lines along it
    ctx.lineCap = 'round'; ctx.lineWidth = W;
    ctx.strokeStyle = light ? 'rgba(250,244,233,.38)' : 'rgba(176,150,112,.2)';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function strip(x, y, h, light) { // straight pass piece, no overlap so no beads
    ctx.fillStyle = light ? 'rgba(250,244,233,.38)' : 'rgba(176,150,112,.2)'; ctx.fillRect(x - W / 2, y, W, h);
  }
  const pt = e => { const r = cv.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}; };
  band.addEventListener('pointerdown', e => { if (e.target.closest('.lines-card')) return; last = pt(e); pass++; });
  band.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !last) { last = pt(e); pass++; }
    if (!last) return; const p = pt(e); stroke(last, p, pass % 2); last = p;
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => band.addEventListener(t, () => { last = null; }));
  base(); addEventListener('resize', () => { base(); auto(true); });
  // the first look: a few straight passes, alternating light and dark, like a freshly done room
  function auto(instant) {
    const r = band.getBoundingClientRect(), n = Math.ceil(r.width / W) + 1, xs = [...Array(n).keys()].map(i => i * W + W / 2);
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) { xs.forEach((x, i) => strip(x, 0, r.height, i % 2 === 0)); return; }
    let i = 0; const go = () => { if (i >= n) return; const x = xs[i]; let y = 0; const lightPass = i % 2 === 0;
      const run = () => { strip(x, y, 40, lightPass); y += 40; if (y < r.height) requestAnimationFrame(run); else { i++; go(); } };
      run(); };
    go();
  }
  if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { auto(false); o.disconnect(); } }, {threshold: .4}).observe(band);
  else auto(true);
}
