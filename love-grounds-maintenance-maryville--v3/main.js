'use strict';
// Header shade, call bar, and the season picker: the leaf-heart takes the season's colours and the pick goes into the message.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const heart = document.querySelector('[data-heart]'), note = document.querySelector('[data-note]'), msg = document.getElementById('msg');
const btns = [...document.querySelectorAll('.seasons button')];
const TAG = /^Start: [^\n]*\n?/;
function pick(b, write) {
  btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  heart.setAttribute('class', 'big-heart ' + b.dataset.s + (write ? ' pop' : ''));
  setTimeout(() => heart.classList.remove('pop'), 350);
  note.textContent = b.textContent + ' it is.';
  if (write && msg) msg.value = `Start: ${b.dataset.t}\n` + msg.value.replace(TAG, '');
}
btns.forEach(b => b.addEventListener('click', () => pick(b, true)));
pick(btns.find(b => b.getAttribute('aria-pressed') === 'true'), false);
