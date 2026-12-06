'use strict';
// Header shadow, phone call bar, river lines that flow with the scroll, and the Trees / Hardscapes halves.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const r1 = document.querySelector('.river .r1'), r2 = document.querySelector('.river .r2');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (!reduced) { r1.style.strokeDashoffset = String(-scrollY * .6); r2.style.strokeDashoffset = String(-scrollY * .9); }
}
addEventListener('scroll', onScroll, {passive: true});
onScroll();

const halves = document.querySelectorAll('.half'), sel = document.getElementById('svcSel'), picked = document.getElementById('picked');
const say = t => { picked.firstChild.textContent = `Picked: ${t}. `; };
function open(h) {
  halves.forEach(x => { x.classList.toggle('open', x === h); x.querySelector('.h-tab').setAttribute('aria-expanded', String(x === h)); });
}
halves.forEach(h => {
  h.querySelector('.h-tab').addEventListener('click', () => {
    open(h);
    document.querySelectorAll('.sv').forEach(b => b.classList.remove('on'));
    const first = h.querySelector('.sv');
    sel.value = first.dataset.v;
    say(h.dataset.s.toLowerCase());
  });
  h.querySelectorAll('.sv').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.sv').forEach(x => x.classList.toggle('on', x === b));
    sel.value = b.dataset.v;
    say(b.dataset.v.toLowerCase());
  }));
});
