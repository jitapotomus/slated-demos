// Header shadow, phone call bar, and the example call playing line by line (once when seen, replay on tap).
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => { hdr.classList.toggle('solid', scrollY > 10); if (bar) bar.classList.toggle('on', scrollY > innerHeight * .8); }, { passive: true });

const lines = [...document.querySelectorAll('#chat li')], notif = document.getElementById('notif');
let timers = [];
function play() {
  timers.forEach(clearTimeout); timers = [];
  lines.forEach(l => l.classList.remove('on')); notif.classList.remove('on');
  if (reduce) { lines.forEach(l => l.classList.add('on')); notif.classList.add('on'); return; }
  let t = 600;
  lines.forEach(l => { timers.push(setTimeout(() => l.classList.add('on'), t)); t += 450 + l.textContent.length * 22; });
  timers.push(setTimeout(() => notif.classList.add('on'), t + 300));
}
document.getElementById('replay').addEventListener('click', play);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { play(); o.disconnect(); } }, { threshold: .3 }).observe(document.getElementById('chat'));
