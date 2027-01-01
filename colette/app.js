{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const parse = t => t.split('\n').map(l => l.split('|')), prices = p => p.includes('/') ? p.split('/').map((n, i) => [['glass', 'bottle'][i], n]) : p.split(', ').map(x => x.includes(' ') ? x.split(' ') : ['', x]);
const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
// ---- what's on: everything that changes lives in now.js, dates are Cincinnati dates
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' }), on = x => (!x.from || x.from <= today) && (!x.to || today <= x.to), bar = NOW.bar.find(on);
if (bar) { $('#bar').hidden = false; $('#bar').textContent = bar.text; $('#bar').href = bar.link; }
const deal = NOW.bar.find(x => on(x) && x.link === '#gifts'); if (deal) { $('#deal').hidden = false; $('#deal').textContent = deal.text; }
const event = x => { $('#event').hidden = false; $('#event').innerHTML = `<div class="in two"><img src="img/${x.poster}" alt="${x.alt}"><div><h2>${x.title}</h2><p>${x.text}</p><a class="btn" href="${x.link}">${x.button}</a></div></div>`; };
const live = NOW.events.find(on); if (live) event(live);
// concept only: shows the sample event on tap
$('#demo').addEventListener('click', () => { event(SAMPLE); location.hash = 'home'; setTimeout(() => $('#event').scrollIntoView({ block: 'center', behavior: 'instant' }), 60); });
let snow = [12, 1, 2].includes(+today.slice(5, 7)); const street = () => { $$('[data-street]').forEach(i => { i.src = `img/${i.dataset.street}${snow ? '' : '-clear'}.webp`; }); $('#season').textContent = snow ? 'see it without snow' : 'see it in winter'; };
street(); $('#season').addEventListener('click', () => { snow = !snow; street(); location.hash = 'home'; scrollTo({ top: 0, behavior: 'instant' }); });
// ---- booking: open days and hours from coletteotr.com, real times live on OpenTable
const OPEN = { 2: 17, 3: 17, 4: 17, 5: 17, 6: 16 }, days = [], now = new Date();
for (let i = 0; days.length < 24; i++) { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i); if (OPEN[x.getDay()] && !NOW.closed.includes(iso(x)) && (i || now.getHours() < 20)) days.push(x); }
$('#b-guests').innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('') + '<option value="7">7+</option>';
$('#b-day').innerHTML = days.map((d, i) => `<option value="${i}">${d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</option>`).join('');
const book = () => {
  const day = days[$('#b-day').value], was = $('#b-time').value || '19:00', g = $('#b-guests').value, big = g === '7'; let h = '';
  for (let m = OPEN[day.getDay()] * 60; m <= 1290; m += 30) { const H = Math.floor(m / 60), M = m % 60 ? '30' : '00'; h += `<option value="${H}:${M}"${`${H}:${M}` === was ? ' selected' : ''}>${H - 12}:${M} pm</option>`; }
  $('#b-time').innerHTML = h; $('#b-go').textContent = big ? 'see our rooms' : 'find a table';
  $('#b-go').href = big ? '#parties' : `https://www.opentable.com/r/colette-restaurant-cincinnati?covers=${g}&dateTime=${iso(day)}T${$('#b-time').value}`;
  $('#b-note').textContent = big ? 'we seat up to 6 online. bigger parties get a room.' : 'you’ll finish on OpenTable.';
};
book(); $('#reserve').addEventListener('change', book); $('#reserve').addEventListener('submit', e => e.preventDefault());
// ---- menu: words only, every dish treated the same. Switching starts the new list at its top, tabs still under the header.
// the price sits on the dish's own line, with dots leading to it like their printed menu. Two sizes get a line each.
const lead = (a, n, tag) => `<p class="lead-to"><${tag}>${a}</${tag}><i></i><strong>$${n}</strong></p>`;
const dish = (n, d, ps) => `<div class="item">${ps.length > 1 ? `<p><b>${n}</b></p>` : lead(n, ps[0][1], 'b')}${d ? `<p class="what">${d}</p>` : ''}${ps.length > 1 ? ps.map(([s, x]) => lead(s, x, 'span')).join('') : ''}</div>`;
const showMenu = k => {
  const m = MENUS[k]; $('#tabs').innerHTML = Object.entries(MENUS).map(([id, x]) => `<button role="tab" id="tab-${id}" aria-controls="sheet" aria-selected="${id === k}" tabindex="${id === k ? 0 : -1}" data-k="${id}">${x.label}</button>`).join('');
  $('#sheet').setAttribute('aria-labelledby', 'tab-' + k);
  $('#sheet').innerHTML = m.groups.map(([t, items]) => `<div class="grp"><h2>${t}</h2>${parse(items).map(([n, d, p]) => `${dish(n, d, prices(p))}`).join('')}</div>`).join('') + `<p class="date">${m.note}</p>`;
};
const swap = k => { showMenu(k); $('#tab-' + k).focus({ preventScroll: true }); scrollTo({ top: 0, behavior: 'instant' }); };
showMenu('diner'); $('#tabs').addEventListener('click', e => { if (e.target.dataset.k) swap(e.target.dataset.k); });
$('#tabs').addEventListener('keydown', e => { const ks = Object.keys(MENUS), i = ks.indexOf(e.target.dataset.k), s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s && i > -1) swap(ks[(i + s + ks.length) % ks.length]); });
// ---- the number picks the room, all four stay listed beside the form
$('#rooms').innerHTML = ROOMS.map(r => `<li data-id="${r.id}"><img src="img/${r.img}.webp" alt="" loading="lazy"><div><h3>${r.name}</h3><b>${r.cap}</b><p>${r.text}</p></div></li>`).join('');
const fit = () => { const n = Math.max(7, Math.min(100, +$('#n').value || 7)), r = ROOMS.find(r => n <= r.max); $('#fit').innerHTML = `room: <b>${r.name}</b>, ${r.cap.split(', ')[1]}`; $$('#rooms li').forEach(l => l.classList.toggle('now', l.dataset.id === r.id)); return n; };
const step = d => { $('#n').value = Math.max(7, Math.min(100, fit() + d)); fit(); }; fit(); $('#n').addEventListener('input', fit); $('#n').addEventListener('change', () => { $('#n').value = fit(); }); $('#less').addEventListener('click', () => step(-1)); $('#moreg').addEventListener('click', () => step(1));
// ---- toggles and forms. A concept, so nothing leaves the page.
const chips = (id, list, one) => { const el = $(id); el.innerHTML = list.map((t, i) => `<button type="button" aria-pressed="${!!one && i === 1}">${t}</button>`).join(''); el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (one) { [...el.children].forEach(c => c.setAttribute('aria-pressed', c === b)); $('#buy').textContent = `buy a ${b.textContent} gift card`; } else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }); };
chips('#amounts', ['$50', '$100', '$150', '$200'], true); $('#buy').textContent = 'buy a $100 gift card'; chips('#roles', ['cook', 'wash', 'serve', 'host']);
const done = (id, text) => $(id).addEventListener('submit', e => { e.preventDefault(); $(id + ' .done').textContent = text + ' (concept: nothing was sent.)'; });
done('#ask', 'merci! we’ll write back about your date.'); done('#join', 'merci! we’ll be in touch.'); done('#mailf', 'you’re in. slowly but surely.');
// ---- today's usual hours, on Cincinnati time
const wd = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' })).getDay(), name = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][wd];
$('#today').textContent = OPEN[wd] ? `${name}s ${OPEN[wd] - 12} to 10 pm` : `closed ${name}s`; $$('#hours dt').forEach(d => { if (d.dataset.d.includes(wd)) { d.classList.add('now'); d.nextElementSibling.classList.add('now'); } });
// ---- short pages. Back works, and every page starts at its top.
const views = $$('.view').map(v => v.dataset.view), title = document.title;
const route = () => {
  const h = location.hash.slice(1), v = views.includes(h) ? h : 'home'; $$('.view').forEach(s => { s.hidden = s.dataset.view !== v; });
  $$('header nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); document.title = v === 'home' ? title : `${{ menu: 'Menu', parties: 'Private dining', visit: 'Visit', gifts: 'Gift cards', team: 'Join the team' }[v]}, Colette`;
  scrollTo({ top: 0, behavior: 'instant' }); if (h === 'reserve') { $('#reserve').scrollIntoView({ block: 'nearest', behavior: 'instant' }); $('#b-guests').focus({ preventScroll: true }); }
};
addEventListener('hashchange', route); document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); route(); } }); route();
}
