'use strict';
// Header line, call bar, and the work list: hover/tap swaps the framed photo; tap also presets the quote form.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const rows = [...document.querySelectorAll('.trades button')], pics = [...document.querySelectorAll('.frame img')], svc = document.getElementById('svc');
function pick(b) {
  rows.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  pics.forEach((p, i) => p.classList.toggle('on', i === +b.dataset.img));
}
rows.forEach(b => {
  b.addEventListener('mouseenter', () => pick(b));
  b.addEventListener('click', () => { pick(b); svc.value = b.dataset.v; });
});
