'use strict';
// Header shadow, call bar, and "How tuff is it?": the slider swaps photo, meter and words, and writes it into the request.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const LEVELS = [
  ['Just dusty', 'Daily driver, light dust.'],
  ['Lived in', 'Crumbs, cups, dog hair, kid stuff.'],
  ['Trail dust', 'Gravel roads and a coat of dust.'],
  ['Mud season', 'Mud up past the doors.'],
];
const range = document.getElementById('tuff'), frames = document.querySelectorAll('.frames img');
const lvl = document.getElementById('lvl'), lvlsay = document.getElementById('lvlsay'), meter = document.getElementById('meter');
const msg = document.getElementById('msg');
let used = false;

function show() {
  const i = Number(range.value);
  frames.forEach((f, n) => f.classList.toggle('on', n === i));
  lvl.textContent = LEVELS[i][0]; lvlsay.textContent = LEVELS[i][1];
  meter.style.width = `${(i + 1) * 25}%`;
  meter.style.background = i < 2 ? '#e07a4a' : '#e6e8ea';
  range.setAttribute('aria-valuetext', LEVELS[i][0]);
  if (used) write();
}
function write() {
  const rest = msg.value.replace(/^How it looks: .*?\.\n?/, '');
  msg.value = `How it looks: ${LEVELS[range.value][0]} (${LEVELS[range.value][1].replace(/\.$/, '')}).` + (rest ? '\n' + rest : '');
}
range.addEventListener('input', () => { used = true; show(); });
document.querySelector('.link.light').addEventListener('click', () => { used = true; write(); });
show();
