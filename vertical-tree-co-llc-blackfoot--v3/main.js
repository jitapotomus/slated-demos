'use strict';
// Header shade, call bar, and the height picker: the tree grows to the picked height next to a house for scale,
// and the pick is written into the request message.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const tree = document.querySelector('[data-tree]'), msg = document.getElementById('msg');
const picks = [...document.querySelectorAll('.picks button')];
const TAG = /^Tree height: [^\n]*\n?/;
function pick(b, write) {
  picks.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  tree.style.transform = `scaleY(${b.dataset.h})`;
  if (write && msg) msg.value = `Tree height: ${b.dataset.t}\n` + msg.value.replace(TAG, '');
}
picks.forEach(b => b.addEventListener('click', () => pick(b, true)));
pick(picks.find(b => b.getAttribute('aria-pressed') === 'true') || picks[0], false);
