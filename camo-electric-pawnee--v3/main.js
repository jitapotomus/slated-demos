'use strict';
// Header shadow + call bar, and "Flip a switch": each breaker sends a spark down the line to its building, lights the
// windows and picks that kind of job in the request form (last switch flipped on wins).
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const read = document.getElementById('read'), kind = document.getElementById('kind');
const brks = [...document.querySelectorAll('.brk')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.spark').forEach(s => {        // a short bright dash that runs the full length
  const L = s.getTotalLength();
  s.style.strokeDasharray = `46 ${L + 60}`; s.style.setProperty('--end', -(L + 10));
});
function say() {
  const on = brks.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.querySelector('.lb').textContent);
  read.innerHTML = on.length ? `<b>${on.join(' + ')}</b> powered up. That's in your request below.` : 'All off. Pick the kind of job you have.';
}
brks.forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true', id = b.dataset.b;
  b.setAttribute('aria-pressed', String(on));
  const bld = document.getElementById('b-' + id), sp = document.getElementById('s-' + id);
  if (on) {
    kind.value = b.querySelector('.lb').textContent;
    if (calm) bld.classList.add('on');
    else { sp.classList.remove('go'); void sp.getBoundingClientRect(); sp.classList.add('go'); setTimeout(() => bld.classList.add('on'), 450); }
  } else bld.classList.remove('on');
  say();
}));
