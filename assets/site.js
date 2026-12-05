'use strict';
window.bookingReceiptText = (form, data, values, amount='') => {
  if (!form.dataset.endpoint) return `This is a sample. Nothing was sent or saved. On your live site, ${form.dataset.business} would receive your request${amount ? ' and estimate of '+amount : ''}.`;
  const first=(values.name || 'there').trim().split(/\s+/)[0];
  let text=`Thanks, ${first}! ${form.dataset.business} got your request${amount ? ' and your estimate of '+amount : ''}. ${data.callback || `You'll hear back within ${data.response_time || '1 to 3 business days'}.`}`;
  if(data.confirmation_email) text+=form.dataset.demo==='true' ? ' Demo: we emailed the copy to Slated Studio.' : ' We also emailed you a copy.';
  else if(form.dataset.demo==='true')text+=' (Demo: this went to Slated Studio.)';
  if(data.duplicate)text+=' Your request was already received; no second request was created.';
  return text;
};
function receivedScreen(form,data,values) {
  const title=document.createElement('h2'), text=document.createElement('p');title.textContent='Received!';text.textContent=window.bookingReceiptText(form,data,values);
  if(data.penciled)text.textContent+=' '+data.penciled;
  else if(data.booked)text.textContent+=` You're booked for ${data.booked} (${data.zone}).`;
  form.replaceChildren(title,text);form.classList.add('booking-received');
  const phone=data.phone || form.dataset.phone;
  if(phone){const link=document.createElement('a');link.href='tel:'+phone.replace(/[^+0-9]/g,'');link.textContent='Call '+phone;form.append(link);}
  title.tabIndex=-1;title.focus();
}
// Sample forms never make a network call. Live forms use only their configured endpoint.
const dayText = day => new Intl.DateTimeFormat('en-US', {weekday:'short', month:'short', day:'numeric', timeZone:'UTC'}).format(new Date(day + 'T12:00:00Z'));
const timeText = hm => { const [h, m] = hm.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
// Some looks join buttons edge to edge; with gaps, every button needs its own border.
const fixBorders = row => row.querySelectorAll('span').forEach(span => { span.style.borderLeft = getComputedStyle(span).borderTop; });
// Pro sites with online booking: a day strip + time buttons. If anything fails,
// the normal "Best day / Best time" fields stay and the form sends a request.
async function slotPicker(form) {
  if (form.dataset.native) return;
  const day = form.elements.namedItem('day'), time = form.querySelector('[name="time"]');
  const url = new URL('/slots', form.dataset.endpoint);
  url.searchParams.set('site', form.dataset.site);
  let data;
  try { const response = await fetch(url.href, {credentials:'omit'}); if (!response.ok) return; data = await response.json(); } catch { return; }
  form.querySelector('.slot-pick')?.remove();
  if (!data.days || !data.days.length) return;
  const group = time && time.closest('.slots,.seg,.pick');
  const old = [day && (day.closest('label') || day), group ? (group.closest('.f,.fld') || group) : time && time.closest('label')].filter(Boolean);
  const box = document.createElement('fieldset');
  box.className = 'slot-pick';
  Object.assign(box.style, {border:'0', padding:'0', margin:'0', minWidth:'0', gridColumn:'1 / -1', display:'grid', gap:'10px'});
  const legend = document.createElement('legend');
  legend.textContent = `${data.label} (${data.zone})`;
  Object.assign(legend.style, {padding:'0', marginBottom:'8px', fontWeight:'600'});
  const strip = (name, items, onPick) => {
    const row = document.createElement('div');
    row.className = group ? group.className : 'slots';
    row.setAttribute('role', 'radiogroup');
    row.setAttribute('aria-label', name === 'slot' ? 'Time' : 'Day');
    Object.assign(row.style, name === 'slot'
      ? {display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(92px,1fr))', gap:'8px'}
      : {display:'flex', flexWrap:'nowrap', overflowX:'auto', gap:'8px', paddingBottom:'4px', scrollSnapType:'x mandatory'});
    items.forEach(([value, text], i) => {
      const label = document.createElement('label'), input = document.createElement('input'), span = document.createElement('span');
      input.type = 'radio'; input.name = name; input.value = value; input.required = name === 'slot';
      span.textContent = text;
      Object.assign(span.style, {whiteSpace:'pre-line', lineHeight:'1.25'});
      if (name !== 'slot') Object.assign(label.style, {flex:'0 0 auto', minWidth:'76px', scrollSnapAlign:'start'});
      input.addEventListener('focus', () => { span.style.outline = '2px solid currentColor'; span.style.outlineOffset = '2px'; });
      input.addEventListener('blur', () => { span.style.outline = ''; });
      if (onPick) input.addEventListener('change', () => onPick(value));
      label.append(input, span); row.append(label);
      if (i === 0 && name !== 'slot') input.checked = true;
    });
    return row;
  };
  let times = document.createElement('div');
  const showTimes = picked => {
    const slots = data.days.find(d => d.day === picked).slots;
    const next = strip('slot', slots.map(t => [`${picked}T${t}`, timeText(t)]));
    times.replaceWith(next); times = next; fixBorders(next);
  };
  const days = strip('slot_day', data.days.map(d => [d.day, dayText(d.day).replace(', ', '\n')]), showTimes);
  box.append(legend, days, times);
  (old[0] || form.querySelector('button[type="submit"]')).before(box);
  old.forEach(el => { el.style.display = 'none'; });
  fixBorders(days);
  showTimes(data.days[0].day);
  const submit = form.querySelector('button[type="submit"]'); if (submit) submit.textContent = 'Book this time';
}
// Optional photos (up to 3): shrunk to ~1600 px JPEGs here, sent with the request, emailed to the owner (never stored).
async function shrinkPhoto(file) {
  let img;
  try { img = await createImageBitmap(file); } catch { throw new Error('One photo could not be opened. Try a JPEG or PNG photo.'); }
  const scale = Math.min(1, 1600 / Math.max(img.width, img.height)), canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  let quality = .78, url = canvas.toDataURL('image/jpeg', quality);
  while (url.length > 1000000 && quality > .4) { quality -= .12; url = canvas.toDataURL('image/jpeg', quality); }
  return url.slice(url.indexOf(',') + 1);
}
function addPhotoField(form) {
  const before = form.querySelector('textarea[name="message"]');
  if (form.dataset.v2 !== 'true' || !before || form.querySelector('input[name="photos"]')) return;
  const label = document.createElement('label'), input = document.createElement('input');
  label.className = 'photo-pick'; label.textContent = 'Add photos (optional, up to 3)';
  Object.assign(input, {type: 'file', name: 'photos', accept: 'image/*', multiple: true});
  input.addEventListener('change', () => { if (input.files.length > 3) { label.dataset.note = 'Only the first 3 photos will be sent.'; } else delete label.dataset.note; });
  label.append(input); before.before(label);
}
// Marketing permission: UNticked by default, full wording shown, not required (the Worker saves its own copy of the words).
window.consentWording = business => `Yes, ${business} may send me reminders and special offers by text, email or automated or AI phone call. Not required to book. Msg and data rates may apply. Reply STOP to opt out.`;
function addConsentField(form) {
  const submit = form.querySelector('button[type="submit"]');
  if (form.dataset.v2 !== 'true' || !submit || form.querySelector('input[name="consent"]')) return;
  const call = document.createElement('label'), cbox = document.createElement('input'), ctext = document.createElement('span');
  call.className = 'consent-pick'; Object.assign(cbox, {type: 'checkbox', name: 'call_consent', value: 'yes'});
  ctext.textContent = 'OK to call or text me about this request, including by an automated assistant. (Not for ads.)';
  call.append(cbox, ctext); submit.before(call);
  const label = document.createElement('label'), box = document.createElement('input'), text = document.createElement('span');
  label.className = 'consent-pick'; Object.assign(box, {type: 'checkbox', name: 'consent', value: 'yes'});
  text.textContent = window.consentWording(form.dataset.business || 'this business');
  label.append(box, text); submit.before(label);
}
// Phone box: digits only, shown as 865-345-3670 (founder 2026-12-05). A leading US 1 is dropped.
function phoneMask(form) {
  const input = form.querySelector('input[name="phone"]'); if (!input) return;
  input.setAttribute('inputmode', 'numeric');  // no maxLength: it would cut a pasted +1 (865) number before we clean it
  input.addEventListener('input', () => {
    let d = input.value.replace(/\D/g, ''); if (d.length > 10 && d[0] === '1') d = d.slice(1); d = d.slice(0, 10);
    input.value = d.length > 6 ? `${d.slice(0,3)}-${d.slice(3,6)}-${d.slice(6)}` : d.length > 3 ? `${d.slice(0,3)}-${d.slice(3)}` : d;
  });
}
document.querySelectorAll('form.demo-form').forEach(form => {
  if (form.dataset.native) return;
  if (form.dataset.slots === 'true' && form.dataset.endpoint) slotPicker(form);
  addPhotoField(form);
  addConsentField(form);
  phoneMask(form);
  const loaded = Date.now();
  form.elements.namedItem('t').value = String(loaded);
  const button = form.querySelector('button[type="submit"]');
  button.disabled = false;
  form.addEventListener('submit', async event => {
    if (form.dataset.native) return;
    event.preventDefault();
    const result = form.querySelector('.form-result');
    if (!form.dataset.endpoint) {
      if(form.dataset.v2==='true'){receivedScreen(form,{},Object.fromEntries(new FormData(form)));return;}
      result.textContent = 'This is a sample. On your live site, this request goes straight to your phone and email.';
      result.hidden = false;
      return;
    }
    if (button.disabled) return;
    button.disabled = true;
    result.hidden = false;
    result.textContent = 'Sending your request…';
    try {
      const values = Object.fromEntries(new FormData(form));
      delete values.photos;
      const files = [...(form.querySelector('input[name="photos"]')?.files || [])].slice(0, 3);
      if (files.length) { result.textContent = 'Preparing your photos…'; values.photos = await Promise.all(files.map(shrinkPhoto)); result.textContent = 'Sending your request…'; }
      values.site = form.dataset.site;
      values.t = loaded;
      values.page = window.location.pathname;
      const campaign = /[?&]c=([a-f0-9-]{36})(?:&|$)/.exec(window.location.search || '')?.[1];  // came from a past-customer email
      if (campaign) values.campaign = campaign;
      if (form.dataset.demo === 'true') values.demo_business = form.dataset.demoBusiness || form.dataset.business;
      const endpoint = new URL(form.dataset.endpoint);
      endpoint.searchParams.set('site', values.site);
      const response = await fetch(endpoint.href, {method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || 'Could not send. Please try again or call.');
      if(form.dataset.v2==='true'){receivedScreen(form,data,values);return;}
      result.textContent = data.booked
        ? `You're booked for ${data.booked} (${data.zone}). ${form.dataset.business} will call if anything needs to change.`
        : `Thanks! ${form.dataset.business} got your request and will call you to confirm.`;
      if (form.dataset.demo === 'true') result.textContent += ' (Demo: this went to Slated Studio.)';
      form.reset();
      form.elements.namedItem('t').value = String(loaded);
      if (form.querySelector('.slot-pick')) slotPicker(form);
    } catch (error) {
      result.textContent = error instanceof TypeError ? 'Could not connect. Please try again or call.' : error.message;
      // A time someone else just took: show the fresh list.
      if (form.querySelector('.slot-pick') && /taken|not open/.test(result.textContent)) slotPicker(form);
    } finally {
      button.disabled = false;
    }
  });
});
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(button => button.addEventListener('click', () => {
  tabs.forEach(other => other.setAttribute('aria-selected', String(other === button)));
  document.querySelectorAll('.panelx').forEach((panel, i) => panel.classList.toggle('on', String(i) === button.dataset.t));
}));
