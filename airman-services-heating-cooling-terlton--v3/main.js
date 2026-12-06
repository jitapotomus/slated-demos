'use strict';
// Header line, call bar, and the thermostat: each pick turns the dial (temp + ring colour) and presets the form.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const MODES = { // shortcut: example temperatures for the drawing only, not a reading
  cold: [58, 'Inside now', "Heat's not keeping up"],
  hot: [86, 'Inside now', "The AC's not keeping up"],
  new: [72, 'New system', "We'll talk it through"],
  check: [72, 'Check-up', 'Before the season hits'],
};
const dial = document.getElementById('dial'), temp = document.getElementById('temp'), lbl = document.getElementById('dial-lbl'),
  say = document.getElementById('dial-say'), svc = document.getElementById('svc'), picks = [...document.querySelectorAll('.th-pick button')];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function roll(to) {
  clearInterval(timer);
  if (still) { temp.value = to; return; }
  timer = setInterval(() => { const n = +temp.value; if (n === to) return clearInterval(timer); temp.value = n + (to > n ? 1 : -1); }, 40);
}
picks.forEach(b => b.addEventListener('click', () => {
  const [t, l, s] = MODES[b.dataset.mode];
  picks.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  dial.dataset.mode = b.dataset.mode; lbl.textContent = l; say.textContent = s; roll(t);
  svc.value = b.dataset.v;
}));
