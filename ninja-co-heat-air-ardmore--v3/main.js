'use strict';
// Blade-cut on every press, header star turns with scroll, call bar, and the thermostat that races back to 72.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.querySelector('.callbar'), hmark = document.getElementById('hmark');
addEventListener('scroll', () => {
  bar.classList.toggle('on', scrollY > innerHeight * .7);
  if (!still) hmark.style.transform = `rotate(${scrollY / 4}deg)`;
}, {passive: true});

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.f button,.chips button,.hdr-call,.callbar');
  if (!el || still) return;
  el.classList.remove('cut'); void el.offsetWidth; el.classList.add('cut');
  setTimeout(() => el.classList.remove('cut'), 420);
});

const thermo = document.querySelector('.thermo'), temp = document.getElementById('temp'), arc = document.getElementById('arc');
const say = document.getElementById('say'), star = document.getElementById('tstar'), note = document.getElementById('dnote');
const svc = document.getElementById('svc'), msg = document.getElementById('msg');
const arcFor = t => Math.max(8, Math.min(405, (t - 50) / 45 * 405)); // 50-95 F over the 270 degree ring
let timer = 0;
function show(t) { temp.textContent = Math.round(t); arc.style.setProperty('--a', arcFor(t) + ' 540'); }
show(72);

document.getElementById('chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const from = +b.dataset.from;
  clearInterval(timer);
  thermo.classList.remove('done', 'hot', 'cold');
  thermo.classList.add(from < 72 ? 'cold' : 'hot');
  show(from); say.textContent = b.dataset.say;
  if (svc) svc.value = b.dataset.svc;
  if (msg && !msg.value) msg.value = b.textContent + '.';
  note.textContent = `"${b.textContent}" is in your request below.`;
  const finish = () => { show(72); thermo.classList.remove('hot', 'cold'); thermo.classList.add('done'); star.classList.remove('spin'); say.textContent = 'Back to 72. Ninja quick.'; };
  if (still) { setTimeout(finish, 600); return; }
  setTimeout(() => {
    star.classList.add('spin');
    let t = from;
    timer = setInterval(() => {
      t += (72 - t) * .2 + (72 > t ? .3 : -.3);
      if (Math.abs(72 - t) < .6) { clearInterval(timer); finish(); } else show(t);
    }, 45);
  }, 700);
});
