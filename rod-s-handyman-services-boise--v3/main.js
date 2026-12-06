'use strict';
// Header shadow, phone call bar, saw blades that spin with the scroll, and the "which room?" house.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const blades = document.querySelectorAll('.spin');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (!reduced) blades.forEach(b => { b.style.transform = `rotate(${scrollY * .25}deg)`; });
}
addEventListener('scroll', onScroll, {passive: true});
onScroll();

const say = document.getElementById('jsay'), list = document.getElementById('jlist');
const sel = document.getElementById('svcSel'), msg = document.getElementById('msg');
const picked = new Set();
function writeMsg() {
  // keep one line we own at the top of the message; leave what they typed
  const line = picked.size ? `Jobs: ${[...picked].join(', ')}.` : '';
  const rest = msg.value.replace(/^Jobs: .*?\.\n?/, '');
  msg.value = line ? line + (rest ? '\n' + rest : '') : rest;
  if (picked.size) sel.value = [...picked][0].split(' (')[0];
}
document.querySelectorAll('.rm').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.rm').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  say.textContent = `${b.dataset.r}: from Rod's list`;
  list.replaceChildren(...b.dataset.j.split('|').map(j => {
    const key = `${j} (${b.dataset.r.toLowerCase()})`;
    const t = document.createElement('button');
    t.type = 'button'; t.className = 'jb'; t.textContent = j; t.setAttribute('aria-pressed', String(picked.has(key)));
    t.addEventListener('click', () => {
      picked.has(key) ? picked.delete(key) : picked.add(key);
      t.setAttribute('aria-pressed', String(picked.has(key)));
      writeMsg();
    });
    return t;
  }));
}));
document.querySelector('.rm').click(); // open on the kitchen so the list isn't empty
