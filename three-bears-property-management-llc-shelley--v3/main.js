'use strict';
// Header shadow, call bar, the rental bedroom that tidies itself as you scroll, and the "which bear's house" size picker.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
const bed = document.getElementById('bed'), say = document.getElementById('roomsay');
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = v => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
// where each loose thing starts (mess) and ends (tidy): x, y, angle
const MOVES = {
  pillowA: [[30, 112, -28], [0, 0, 0]],
  pillowB: [[40, -14, 24], [0, 0, 0]],
  towel1: [[190, 318, 14], [352, 200, 0]],
  towel2: [[268, 336, -9], [354, 184, 0]],
  cup: [[452, 300, 0], [452, 300, 0]],
};
const LINES = [[.2, 'Guest just checked out.'], [.55, 'Picking up after them...'], [.96, 'Fresh linens, towels folded...'], [1.01, 'Just right. Ready for the next guest.']];

function room(p) {
  for (const [id, [a, b]] of Object.entries(MOVES)) {
    const t = clamp((p - (id.startsWith('pillow') ? .1 : .35)) / .45);
    const [x, y, r] = a.map((v, i) => lerp(v, b[i], t));
    const pivot = id.startsWith('pillow') ? (id === 'pillowA' ? '148 200' : '254 200') : '35 9';
    $(id).setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)} ${pivot})`);
  }
  const s = clamp((p - .3) / .3);
  $('messy').style.opacity = String(1 - s);
  $('neat').style.opacity = $('fold').style.opacity = String(s);
  $('cup').style.opacity = String(1 - clamp((p - .4) / .2));
  $('done').classList.toggle('on', p >= .97);
  say.textContent = LINES.find(([at]) => p < at)[1];
}

function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  const r = bed.getBoundingClientRect();
  room(reduced ? 1 : clamp((innerHeight * .5 - r.top) / (r.height * .55)));
}
addEventListener('scroll', onScroll, {passive: true});
addEventListener('resize', onScroll);
onScroll();

// size picker writes one line at the top of the message
const msg = $('msg'), pksay = $('pksay');
document.querySelectorAll('.pk').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.pk').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  msg.value = `Rental size: ${b.dataset.s}.` + (msg.value.replace(/^Rental size: .*?\.\n?/, '') ? '\n' + msg.value.replace(/^Rental size: .*?\.\n?/, '') : '');
  pksay.textContent = `${b.dataset.s.split(':')[0]}. Got it, that's in your request below.`;
}));
