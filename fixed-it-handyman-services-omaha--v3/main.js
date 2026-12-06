'use strict';
// Header line, call bar, and the fix-it list: add jobs to a legal pad, check them off, send the list to the request.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const adder = document.getElementById('adder'), job = document.getElementById('job'), items = document.getElementById('items');
const empty = document.getElementById('empty'), stamp = document.getElementById('stamp'), send = document.getElementById('sendList');
const msg = document.getElementById('msg'), service = document.querySelector('select[name=service]');
const MAX = 8; // the pad has room for 8 lines

function refresh() {
  const n = items.children.length;
  empty.hidden = n > 0; send.disabled = n === 0;
  job.disabled = n >= MAX; job.placeholder = n >= MAX ? 'The pad is full. Send it!' : 'Type one thing that needs fixing';
}
adder.addEventListener('submit', e => {
  e.preventDefault();
  const t = job.value.trim();
  if (!t || items.children.length >= MAX) return;
  const li = document.createElement('li');
  li.textContent = t; li.tabIndex = 0; li.setAttribute('role', 'checkbox'); li.setAttribute('aria-checked', 'false');
  items.appendChild(li); job.value = ''; stamp.classList.remove('on'); refresh(); job.focus();
});
function toggle(li) { const on = li.classList.toggle('ok'); li.setAttribute('aria-checked', String(on)); }
items.addEventListener('click', e => { if (e.target.tagName === 'LI') toggle(e.target); });
items.addEventListener('keydown', e => { if (e.target.tagName === 'LI' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); toggle(e.target); } });

send.addEventListener('click', () => {
  const list = [...items.children].map(li => '- ' + li.textContent);
  if (!list.length) return;
  msg.value = 'My fix-it list:\n' + list.join('\n') + '\n' + (msg.value.startsWith('My fix-it list:') ? '' : msg.value);
  service.value = list.length === 1 ? 'One job' : list.length <= 3 ? 'A few jobs' : 'A long list';
  stamp.classList.remove('on'); void stamp.offsetWidth; stamp.classList.add('on');
  setTimeout(() => document.getElementById('request').scrollIntoView({behavior: 'smooth'}), 700);
});
refresh();
