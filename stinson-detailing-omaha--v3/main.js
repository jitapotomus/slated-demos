'use strict';
// Header shadow, phone call bar, and "What are we cleaning?": pick a vehicle, a drop lands on it, slide how dirty it is.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const SHAPES = {
  Car: ['M14 58V46c0-4 3-7 7-8l30-6 22-16c4-3 9-4 14-4h42c6 0 11 2 15 6l18 16 20 3c6 1 10 5 10 11v6c0 3-2 5-5 5H19c-3 0-5-2-5-5Z', 52, 150, 13],
  SUV: ['M12 58V36c0-5 3-8 8-9l18-3 14-14c3-3 7-4 11-4h76c5 0 9 2 12 6l12 16 16 3c6 1 9 5 9 10v17c0 3-2 5-5 5H17c-3 0-5-2-5-5Z', 50, 152, 14],
  Truck: ['M10 58V42c0-3 2-5 5-5h82V14c0-3 2-5 5-5h36c4 0 8 2 10 5l14 20 18 4c5 1 8 5 8 10v10c0 3-2 5-5 5H15c-3 0-5-2-5-5Z', 46, 156, 14],
  Van: ['M12 58V18c0-5 4-9 9-9h112c5 0 9 2 12 6l22 26 16 4c4 1 7 4 7 9v4c0 3-2 5-5 5H17c-3 0-5-2-5-5Z', 50, 152, 13],
};
const LOOKS = ['Pretty clean', 'A little dusty', 'Needs work', 'Road-trip mess'];
const body = document.getElementById('bodyPath'), wh = document.querySelectorAll('.big .wh'), hubs = document.querySelectorAll('.big .hub');
const mud = document.querySelector('.mud'), glint = document.querySelector('.glint'), drop = document.querySelector('.drop2'), splash = document.querySelector('.splash');
const dirt = document.getElementById('dirt'), said = document.getElementById('said'), svc = document.getElementById('svc'), msg = document.getElementById('msg');
let ride = '';

const replay = el => { el.classList.remove('go'); void el.getBoundingClientRect(); el.classList.add('go'); };
function look() {
  const v = +dirt.value;
  mud.style.opacity = [0, .25, .5, .78][v];
  dirt.setAttribute('aria-valuetext', LOOKS[v]);
  said.textContent = ride ? `${ride}, ${LOOKS[v].toLowerCase()}. That's in your request below.` : 'Pick a vehicle above.';
  if (ride) {
    // keep one line in the message that we own, and leave whatever they typed
    const line = `Vehicle: ${ride}. Looks: ${LOOKS[v].toLowerCase()}.`;
    msg.value = /^Vehicle: .*?\.\sLooks: .*?\./.test(msg.value) ? msg.value.replace(/^Vehicle: .*?\.\sLooks: .*?\./, line) : (line + (msg.value ? '\n' + msg.value : ''));
  }
}
document.querySelectorAll('.ride').forEach(b => b.addEventListener('click', () => {
  ride = b.dataset.v;
  document.querySelectorAll('.ride').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const [d, a, c, r] = SHAPES[ride];
  body.setAttribute('d', d);
  [a, c].forEach((cx, i) => { wh[i].setAttribute('cx', cx); hubs[i].setAttribute('cx', cx); wh[i].setAttribute('r', r); });
  svc.value = ride;
  replay(drop); replay(splash); replay(glint);
  look();
}));
dirt.addEventListener('input', look);
look();
