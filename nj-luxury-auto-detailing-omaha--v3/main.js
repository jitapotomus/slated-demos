'use strict';
// Call bar, seams that stitch in on scroll, and the before/after slider.
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => { if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7); }, {passive: true});

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('sewn'); io.unobserve(e.target); } }), {threshold: .1});
document.querySelectorAll('.seam-line').forEach(s => io.observe(s));

const cmp = document.getElementById('cmp'), r = document.getElementById('cmpR');
const set = () => cmp.style.setProperty('--x', r.value + '%');
r.addEventListener('input', set);
r.addEventListener('pointerdown', () => cmp.classList.add('drag'));
addEventListener('pointerup', () => cmp.classList.remove('drag'));
set();
