'use strict';
// Header shadow, phone call bar, the yard cut-away (landscape / concrete / sprinklers), and the English / Spanish switch.
const hdr = document.getElementById('hdr'), bar = document.querySelector('.callbar');
addEventListener('scroll', () => {
  hdr.classList.toggle('solid', scrollY > 10);
  if (bar) bar.classList.toggle('on', scrollY > innerHeight * .7);
}, {passive: true});

const cut = document.getElementById('cut'), sel = document.getElementById('svcSel');
document.querySelectorAll('.part').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.part').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  cut.dataset.on = b.dataset.p; sel.value = b.dataset.s;
  cut.classList.remove('go'); void cut.getBoundingClientRect(); cut.classList.add('go');
}));

// Spanish copy lives in data-es; the English is kept in data-en the first time we switch
const lang = document.getElementById('lang');
lang.addEventListener('click', () => {
  const es = lang.getAttribute('aria-pressed') !== 'true';
  lang.setAttribute('aria-pressed', String(es));
  lang.textContent = es ? 'English' : 'Español';
  lang.lang = es ? 'en' : 'es';
  document.documentElement.lang = es ? 'es' : 'en';
  document.querySelectorAll('[data-es]').forEach(el => {
    if (!('en' in el.dataset)) el.dataset.en = el.textContent;
    el.textContent = es ? el.dataset.es : el.dataset.en;
  });
});
