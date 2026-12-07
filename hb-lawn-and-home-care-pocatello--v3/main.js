'use strict';
// A little house pops off every press, call bar, and the weekend list that tidies the drawn yard.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});

document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.btn,.f button,.todo button,.hdr-call,.callbar');
  if (!el || still) return;
  const r = el.getBoundingClientRect(), p = document.createElement('i');
  p.className = 'pop'; p.style.left = (e.clientX - r.left) + 'px'; p.style.top = (e.clientY - r.top) + 'px';
  el.appendChild(p); setTimeout(() => p.remove(), 600);
});

const scene = document.getElementById('scene'), note = document.getElementById('lnote'), msg = document.getElementById('msg');
const LIST = 'My weekend list: ';
document.getElementById('todo').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on);
  scene.classList.toggle(b.dataset.job, on);
  const picked = [...document.querySelectorAll('#todo button[aria-pressed=true]')].map(x => x.textContent.trim().toLowerCase());
  note.textContent = picked.length ? `${picked.length} of 5 ticked. Your list is in the request below.` : 'Nothing ticked yet.';
  if (!msg) return;
  const rest = msg.value.split('\n').filter(l => !l.startsWith(LIST)).join('\n').trim();
  msg.value = [picked.length ? LIST + picked.join(', ') + '.' : '', rest].filter(Boolean).join('\n');
});
