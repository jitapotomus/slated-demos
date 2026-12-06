'use strict';
// Call bar, the scroll clearing (cut line + blade sweep the thicket away to open pasture), and the land questions that fill the request.
const bar = document.querySelector('.callbar'), clear = document.getElementById('clear'), pin = clear.querySelector('.pin');
const fill = document.getElementById('fill'), pct = document.getElementById('pct');
const h = document.getElementById('clearH'), p = document.getElementById('clearP');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ticking = false;

function frame() {
  ticking = false;
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = clear.getBoundingClientRect(), run = r.height - pin.offsetHeight;
  const t = calm ? 1 : Math.max(0, Math.min(1, -r.top / Math.max(1, run * .85)));
  const x = (t * 100).toFixed(1);
  pin.style.setProperty('--x', x + '%');
  pin.style.setProperty('--r', (t * 1440).toFixed(0) + 'deg');
  fill.style.width = x + '%';
  pct.textContent = Math.round(t * 100) + '%';
  const done = t > .97;
  h.textContent = done ? 'Opened up.' : t > .05 ? 'Clearing.' : 'Overgrown.';
  p.textContent = done ? 'Room for cattle, a fence line, a cabin, or just a view again.' : 'Keep scrolling to clear it.';
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
addEventListener('resize', frame);
frame();

// "How much land?" (pick one) and "What's on it?" (pick any): written into the top of the message.
const msg = document.getElementById('msg');
document.querySelectorAll('.q button').forEach(b => b.addEventListener('click', () => {
  if (b.hasAttribute('data-multi')) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  else b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const size = document.querySelector('#size [aria-pressed=true]');
  const what = [...document.querySelectorAll('#what [aria-pressed=true]')].map(x => x.textContent.toLowerCase());
  const line = [size && `Land: ${size.textContent.toLowerCase()}`, what.length && `On it: ${what.join(', ')}`].filter(Boolean).join('. ');
  const rest = msg.value.replace(/^(Land: [^\n]*|On it: [^\n]*)\n?/, '');
  msg.value = (line ? line + '.' : '') + (rest ? (line ? '\n' : '') + rest : '');
}));
