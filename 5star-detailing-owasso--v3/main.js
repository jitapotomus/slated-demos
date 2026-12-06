'use strict';
// Header line, call bar, the inspection light (pointer or slow sweep), and the inside/outside picker.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

// light: follows the pointer; when nobody is touching it, it sweeps slowly by itself
const panel = document.getElementById('panel'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastTouch = 0, t0 = performance.now();
const put = (x, y) => { panel.style.setProperty('--x', x + '%'); panel.style.setProperty('--y', y + '%'); };
function aim(e) {
  const r = panel.getBoundingClientRect();
  put(((e.clientX - r.left) / r.width * 100).toFixed(1), ((e.clientY - r.top) / r.height * 100).toFixed(1));
  lastTouch = performance.now();
}
panel.addEventListener('pointermove', aim);
panel.addEventListener('pointerdown', aim);
if (!still) {
  const io = new IntersectionObserver(([en]) => { panel.dataset.on = en.isIntersecting ? '1' : ''; });
  io.observe(panel);
  (function sweep(t) {
    if (panel.dataset.on && t - lastTouch > 2500) {
      const k = (t - t0) / 1000;
      put((50 + Math.sin(k * .55) * 36).toFixed(1), (50 + Math.sin(k * 1.1) * 22).toFixed(1));
    }
    requestAnimationFrame(sweep);
  })(t0);
} else put(50, 50);

// picker: swaps the photo and the note, and sets the request form
const PICK = {
  in: ['img/det-interior.jpg', 'Wiping down a steering wheel and dash', 'Inside detail', "Tell us what's going on in there: kids, dogs, spills, smoke. It goes straight into your request."],
  out: ['img/det-wheel.jpg', 'Brushing a wet wheel with a detail brush', 'Outside detail', 'Tell us about the paint and wheels: road grime, water spots, scratches, swirl marks.'],
  both: ['img/det-foam.jpg', 'A detailer rinsing a car in a wash bay', 'Inside and outside', 'The whole car, top to bottom. Tell us the year, make and model and how it looks today.'],
};
const img = document.getElementById('pick-img'), note = document.getElementById('pick-note'), svc = document.getElementById('svc');
const btns = [...document.querySelectorAll('.pick button')];
btns.forEach(b => b.addEventListener('click', () => {
  const [src, alt, label, text] = PICK[b.dataset.k];
  btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  note.textContent = text; svc.value = label;
  if (!img.src.endsWith(src)) { img.classList.add('swap'); setTimeout(() => { img.src = src; img.alt = alt; img.classList.remove('swap'); }, 180); }
}));
