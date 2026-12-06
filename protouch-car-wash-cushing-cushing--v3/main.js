'use strict';
// Header shadow + call bar, and the wash bay: SOAP builds foam on the drawn car, RINSE sweeps a water sheet across
// (foam drops off as it passes, dull paint turns glossy), DRY runs a shine streak along the car.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const foam = document.getElementById('foam'), sheet = document.getElementById('sheet'), glint = document.getElementById('glint');
const car = document.getElementById('car'), read = document.getElementById('read');
const bubbles = [...foam.querySelectorAll('circle')];
bubbles.forEach((b, i) => b.style.setProperty('--d', i * 9 + 'ms'));   // stagger (CSP blocks inline style attributes)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const restart = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };
const say = html => { read.innerHTML = html; };
let soaped = false;

const steps = {
  soap() {
    bubbles.forEach(b => b.classList.remove('off'));
    foam.classList.add('on'); soaped = true;
    say('<b>Soaped up.</b> Now rinse it.');
  },
  rinse() {
    if (!soaped) { say('Soap first, then rinse.'); return; }
    if (calm) { foam.classList.remove('on'); car.classList.add('clean'); soaped = false; say('<b>Rinsed.</b> Dry it off.'); return; }
    restart(sheet, 'go');
    bubbles.forEach(b => setTimeout(() => b.classList.add('off'), (+b.getAttribute('cx') + 80) / 900 * 1300));
    setTimeout(() => car.classList.add('clean'), 500);
    setTimeout(() => { foam.classList.remove('on'); bubbles.forEach(b => b.classList.remove('off')); soaped = false; }, 1500);
    say('<b>Rinsing...</b> then dry it off.');
  },
  dry() {
    if (!car.classList.contains('clean')) { say('Still dirty. Soap and rinse first.'); return; }
    if (!calm) restart(glint, 'go');
    say('<b>Clean and dry.</b> Bring yours to Protouch for real.');
  }
};
document.querySelectorAll('.push').forEach(btn => btn.addEventListener('click', () => {
  steps[btn.dataset.step]();
  btn.classList.add('done');
}));
