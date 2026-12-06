'use strict';
// Header shadow, call bar, fence drawings that draw in, list picks, and the gate in front of the bid form.
document.documentElement.classList.add('js');
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true});
onScroll();

const items = document.querySelectorAll('.it');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
}), {threshold: .6});
items.forEach(i => io.observe(i));

const yard = document.getElementById('yard'), sel = document.getElementById('svcSel');
const openGate = () => yard.classList.add('opened');
document.getElementById('openGate').addEventListener('click', () => {
  openGate();
  setTimeout(() => yard.querySelector('input[name="name"]').focus({preventScroll: true}), 900);
});
yard.addEventListener('focusin', e => { if (e.target.closest('form')) openGate(); });

items.forEach(b => b.addEventListener('click', () => {
  items.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  sel.value = b.dataset.s;
  openGate();
  document.getElementById('gate').scrollIntoView({behavior: 'smooth'});
}));
document.querySelectorAll('a[href="#gate"]').forEach(a => a.addEventListener('click', openGate));
