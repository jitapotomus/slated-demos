'use strict';
// Header shade, call bar, and the work list: the job nearest the middle of the screen lights its part of the tree.
const hdr = document.getElementById('top'), bar = document.querySelector('.callbar');
const tree = document.querySelector('[data-tree]'), jobs = [...document.querySelectorAll('[data-z]')];
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
  let best = jobs[0], bd = Infinity;
  for (const j of jobs) { const r = j.getBoundingClientRect(), d = Math.abs(r.top + r.height / 3 - innerHeight / 2); if (d < bd) { bd = d; best = j; } }
  jobs.forEach(j => j.classList.toggle('on', j === best));
  tree.setAttribute('class', best.dataset.z);
}
addEventListener('scroll', onScroll, {passive: true}); onScroll();
