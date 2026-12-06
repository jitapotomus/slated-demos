'use strict';
// Header shadow, call bar, the year that turns with the scroll (winter -> summer), and the hot/cold buttons.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const sec = document.getElementById('seasons'), stick = sec.querySelector('.stick');
const rect = document.getElementById('coolrect'), label = document.getElementById('slabel'), head = document.getElementById('shead');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = [14, 36, 64], S = [194, 65, 12]; // winter night blue -> summer burnt orange (both keep white text readable)
const clamp = v => Math.min(1, Math.max(0, v));
let season = '';

function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = sec.getBoundingClientRect();
  const p = clamp(-r.top / (r.height - stick.offsetHeight));
  const c = clamp((p - .38) / .24); // hold winter, switch fast at the middle (a slow mix goes muddy brown)
  const mix = W.map((w, i) => Math.round(w + (S[i] - w) * c));
  stick.style.setProperty('--bg', `rgb(${mix})`);
  stick.style.setProperty('--snow', String(clamp(1 - p * 1.8)));
  stick.style.setProperty('--sunop', String(clamp((p - .45) / .4)));
  stick.style.setProperty('--fall', reduced ? '0px' : `${Math.round(p * 700)}px`);
  stick.style.setProperty('--flame', String(clamp((.62 - p) / .24)));
  stick.style.setProperty('--coolop', String(clamp((p - .38) / .24)));
  rect.setAttribute('x', String(200 * (1 - clamp((p - .15) / .7))));
  const now = p < .5 ? 'winter' : 'summer';
  if (now !== season) {
    season = now;
    label.textContent = now === 'winter' ? 'Winter' : 'Summer';
    head.textContent = now === 'winter' ? 'Cold out. Warm in.' : 'Hot out. Cool in.';
  }
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', onScroll);
onScroll();

// buttons and links that pick heating / cooling in the form
const sel = document.getElementById('svcSel'), say = document.getElementById('pksay');
function pick(s) { sel.value = s; }
document.querySelectorAll('.pk').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.pk').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  pick(b.dataset.s);
  say.textContent = `${b.dataset.s} is picked in your request below.`;
}));
document.querySelectorAll('a[data-s]').forEach(a => a.addEventListener('click', () => pick(a.dataset.s)));
