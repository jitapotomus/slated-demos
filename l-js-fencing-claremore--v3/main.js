'use strict';
// Header line, call bar, signpost picks -> form service, and the fence-length meter -> form message.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const svc = document.getElementById('svc'), signs = [...document.querySelectorAll('.signpost button')];
signs.forEach(b => b.addEventListener('click', () => {
  signs.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  svc.value = b.dataset.v;
  document.getElementById('request').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}));
const ft = document.getElementById('ft'), out = document.getElementById('ft-out'), run = document.getElementById('run'),
  sections = document.getElementById('sections'), msg = document.getElementById('msg');
let touched = false;
function meter() {
  const n = +ft.value;
  out.value = n;
  run.style.width = (n / 400 * 100) + '%';
  const s = Math.ceil(n / 8);
  sections.textContent = `That's about ${s} eight-foot section${s === 1 ? '' : 's'}.`;
  if (touched) msg.value = msg.value.replace(/^About \d+ feet of fence\.\s*/, '').replace(/^/, `About ${n} feet of fence. `).trim() + ' ';
}
ft.addEventListener('input', () => { touched = true; meter(); });
meter();
