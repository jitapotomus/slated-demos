'use strict';
// Header shade, call bar, the neon sign switching on once, and the spa menu: a pick sets the treatment in the form.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
document.querySelector('.hero .neon').classList.add('on');
const svc = document.getElementById('svc'), items = [...document.querySelectorAll('.card button')];
items.forEach(b => b.addEventListener('click', () => {
  items.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  svc.value = b.dataset.v;
  document.getElementById('request').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}));
