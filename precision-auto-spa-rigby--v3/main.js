'use strict';
// Header shadow, call bar, and the truck picker: each service lights its part of the pickup and goes into the request.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const rig = document.getElementById('rig'), sweep = document.getElementById('sweep');
const buttons = [...document.querySelectorAll('#picks button')];
const tally = document.getElementById('tally'), msg = document.getElementById('msg'), svc = document.getElementById('svc');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timers = [];

function glint() {  // a light sweep across the body, restarted on every press
  sweep.classList.remove('go'); void sweep.getBBox(); sweep.classList.add('go');
}
function paintIn() {  // swirls show up, the polish pass wipes them off
  timers.forEach(clearTimeout); timers = [];
  if (calm) { rig.classList.add('paint'); return; }
  rig.classList.add('swirl');
  timers.push(setTimeout(glint, 380), setTimeout(() => { rig.classList.remove('swirl'); rig.classList.add('paint'); }, 820));
}
function picked() { return buttons.filter(b => b.getAttribute('aria-pressed') === 'true'); }
function update() {
  const names = picked().map(b => b.querySelector('b').textContent);
  tally.textContent = names.length ? `${names.length} picked: ${names.join(', ')}.` : 'Nothing picked yet.';
}
function write() {
  const names = picked().map(b => b.querySelector('b').textContent);
  if (!names.length) return;
  svc.value = names.length === 1 ? names[0] : 'A few things (in my message)';
  const rest = msg.value.replace(/^I'd like: .*?\.\n?/, '');
  msg.value = `I'd like: ${names.join(', ')}.` + (rest ? '\n' + rest : '');
}

buttons.forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true', s = b.dataset.s;
  b.setAttribute('aria-pressed', String(on));
  if (s === 'paint') { if (on) paintIn(); else { timers.forEach(clearTimeout); rig.classList.remove('paint', 'swirl'); } }
  else rig.classList.toggle(s, on);
  if (s === 'wax' && on && !calm) glint();
  if (s === 'wax' || (s === 'paint' && !on)) rig.classList.toggle('paint', picked().some(x => x.dataset.s === 'paint') || picked().some(x => x.dataset.s === 'wax'));
  update(); write();
}));
document.getElementById('use').addEventListener('click', write);
