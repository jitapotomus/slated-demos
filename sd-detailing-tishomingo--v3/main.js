'use strict';
// Call bar, the truck-dash radio (push buttons, needle, station display), and the seat stitching that runs once on sight.
const bar = document.querySelector('.callbar');
addEventListener('scroll', () => bar.classList.toggle('on', scrollY > innerHeight * .7), {passive: true});

const ST = [
  ['Auto', 'Cars and trucks, inside and out.', 'Car or truck'],
  ['Boat', 'Boats, fresh off the lake or out of storage.', 'Boat'],
  ['RV', 'Campers and RVs, the big ones too.', 'RV'],
  ['ATV / UTV', 'Four-wheelers and side-by-sides, mud and all.', 'ATV or UTV'],
  ['Farm', 'Tractors and farm equipment.', 'Farm equipment'],
  ['Seats', 'Seat upholstery for worn and torn seats.', 'Seat upholstery']
];
const needle = document.getElementById('needle'), veh = document.getElementById('veh'), use = veh.querySelector('use');
const st = document.getElementById('st'), stx = document.getElementById('stx'), svc = document.getElementById('svc');
const btns = [...document.querySelectorAll('.pb')];
btns.forEach(b => {
  b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => {
    const i = +b.dataset.i;
    btns.forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    needle.style.left = `${4 + 92 * (i + .5) / 6}%`;
    use.setAttribute('href', '#v' + i);
    veh.classList.remove('pop'); void veh.offsetWidth; veh.classList.add('pop');
    st.textContent = ST[i][0]; stx.textContent = ST[i][1] + ' Added to your quote request.';
    svc.value = ST[i][2];
  });
});

const seats = document.getElementById('seats');
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { seats.classList.add('seen'); o.disconnect(); } }), {threshold: .4}).observe(seats);
