'use strict';
// Example timeline: show the messages one by one, then the owner notification.
(() => {
  const items = [...document.querySelectorAll('#chat li')], notif = document.getElementById('notif');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [];
  const play = () => {
    timers.forEach(clearTimeout); timers = [];
    items.forEach(li => li.classList.remove('on')); notif.classList.remove('on');
    if (reduce) { items.forEach(li => li.classList.add('on')); notif.classList.add('on'); return; }
    items.forEach((li, i) => timers.push(setTimeout(() => li.classList.add('on'), 700 + i * 1300)));
    timers.push(setTimeout(() => notif.classList.add('on'), 700 + items.length * 1300));
  };
  document.getElementById('replay').addEventListener('click', play);
  const hdr = document.getElementById('hdr');
  addEventListener('scroll', () => hdr.classList.toggle('solid', scrollY > 10), {passive: true});
  play();
})();
