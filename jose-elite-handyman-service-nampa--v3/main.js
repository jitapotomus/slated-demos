'use strict';
// Header shade, call bar, and the one-box start: what you write first is carried into the request form.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const first = document.getElementById('first'), msg = document.getElementById('msg'), go = document.getElementById('go');
go.addEventListener('click', () => {
  if (first.value.trim()) msg.value = first.value.trim();
  document.getElementById('request').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  setTimeout(() => document.querySelector('#request input[name="name"]').focus({preventScroll: true}), 600);
});
