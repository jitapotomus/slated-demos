'use strict';
// Saw blade turns with the page, the list pad fills the request box, call bar after the hero.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('top'), ring = document.querySelector('.ring'), bar = document.querySelector('.callbar');
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('solid', y > 10);
  if (ring && !reduce) ring.style.setProperty('--spin', (y * 0.25) + 'deg');
  if (bar) bar.classList.toggle('on', y > innerHeight * 0.7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const lines = document.getElementById('pad-lines'), add = document.getElementById('pad-add'), input = document.getElementById('pad-input');
const send = document.getElementById('pad-send'), count = document.getElementById('pad-count'), msg = document.getElementById('msg');
const jobs = [];
function draw() {
  lines.replaceChildren(...jobs.map((job, i) => {
    const li = document.createElement('li'), span = document.createElement('span'), x = document.createElement('button');
    span.textContent = job; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove ' + job);
    x.addEventListener('click', () => { jobs.splice(i, 1); draw(); });
    li.append(span, x); return li;
  }));
  count.textContent = jobs.length + (jobs.length === 1 ? ' job' : ' jobs');
  send.disabled = !jobs.length;
}
add.addEventListener('submit', e => {
  e.preventDefault();
  const job = input.value.trim();
  if (!job || jobs.length >= 12) return;
  jobs.push(job); input.value = ''; draw(); input.focus();
});
send.addEventListener('click', () => {
  msg.value = 'My list:\n' + jobs.map((j, i) => (i + 1) + '. ' + j).join('\n') + (msg.value.trim() ? '\n\n' + msg.value.trim() : '');
  const pick = document.querySelector('select[name="service"]'); if (pick && jobs.length > 1) pick.value = 'A list of jobs';
  document.getElementById('request').scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
  setTimeout(() => document.querySelector('input[name="name"]').focus({preventScroll: true}), reduce ? 0 : 700);
});
draw();
