(() => {
  'use strict';

  const PRODUCTS = {
    'ash-grey-clasp-polo': {
      name: 'Ash Grey Clasp Polo', col: 'uniform-2', cat: 'polos', badge: 'New', price: 70, sizes: ['S', 'M', 'L', 'XL'],
      color: 'Ash Grey', dot: 'ash', fam: 'polo', skip: [4],
      imgs: 8, flat: 5, chart: 8, clip: '', made: true,
      style: ['indigo-pleated-jorts', 'light-indigo-pleated-jorts', 'spirit-denim'],
      fabric: '260 gsm, 100% cotton', fit: 'Boxy fit, cropped at the hip', model: "Model is 5'8, wearing S",
      line: 'Heavy cotton pique with two metal clasps where the buttons usually go.'
    },
    'jet-black-clasp-polo': {
      name: 'Jet Black Clasp Polo', alt: 3, col: 'uniform-2', cat: 'polos', badge: 'New', price: 70, sizes: ['S', 'M', 'L', 'XL'],
      color: 'Jet Black', dot: 'black', fam: 'polo',
      imgs: 8, flat: 5, chart: 8, clip: 'uniform2', made: true,
      style: ['light-indigo-pleated-jorts', 'indigo-pleated-jorts', 'spirit-denim'],
      fabric: '260 gsm, 100% cotton', fit: 'Boxy fit, cropped at the hip', model: "Model is 6'2, wearing L",
      line: 'Heavy cotton pique with two metal clasps where the buttons usually go.'
    },
    'indigo-pleated-jorts': {
      name: 'Indigo Pleated Jorts', alt: 4, col: 'uniform-2', cat: 'jorts', badge: 'New', price: 95, sizes: ['28', '30', '32', '34', '36'],
      color: 'Indigo', dot: 'indigo', fam: 'jorts',
      imgs: 8, flat: 5, chart: 8, clip: 'uniform2', made: true,
      style: ['ash-grey-clasp-polo', 'jet-black-clasp-polo'],
      fabric: '100% cotton raw denim', fit: 'Long and wide, pleated side panels', model: "Model is 5'8, wearing 28",
      line: 'Raw denim with pleats running down both sides. Fades to you.'
    },
    'light-indigo-pleated-jorts': {
      name: 'Light Indigo Pleated Jorts', col: 'uniform-2', cat: 'jorts', badge: 'New', price: 95, sizes: ['28', '30', '32', '34', '36'],
      color: 'Light Indigo', dot: 'lindigo', fam: 'jorts',
      imgs: 8, flat: 5, chart: 8, clip: 'uniform2', made: true,
      style: ['jet-black-clasp-polo', 'ash-grey-clasp-polo'],
      fabric: '100% cotton raw denim', fit: 'Long and wide, pleated side panels', model: "Model is 6'3, wearing 34",
      line: 'The lighter wash, same pleats down both sides.'
    },
    'wavy-pleated-raw-denim-jacket': {
      name: 'Wavy Pleated Raw Denim Jacket', col: 'distorted', cat: 'jackets', badge: 'Worn by Khalid', price: 215, sizes: ['S', 'M', 'L', 'XL'],
      imgs: 8, flat: 5, chart: 0, clip: 'made', made: false,
      style: ['wavy-pleated-raw-denim-pants', 'spirit-denim'],
      fabric: '11 oz raw denim, made in Los Angeles', fit: 'Cropped baggy fit, removable hood', model: "Model is 6'2, wearing L",
      line: 'Wavy pleats down the front, contrast stitching, a hood that comes off.'
    },
    'wavy-pleated-raw-denim-pants': {
      name: 'Wavy Pleated Raw Denim Pants', col: 'distorted', cat: 'denim', badge: 'Worn by Khalid', price: 130, sizes: ['28', '30', '32', '34', '36'],
      imgs: 6, flat: 4, chart: 6, clip: 'made', made: false,
      style: ['wavy-pleated-raw-denim-jacket', 'jet-black-clasp-polo'],
      fabric: '11 oz raw denim, made in Los Angeles', fit: 'Baggy fit, pleated sides', model: "Model is 6'2, wearing 32",
      line: 'The other half of the set. Pleats ripple down both legs.'
    },
    'spirit-denim': {
      name: 'Spirit Denim', col: 'rebirth', cat: 'denim', badge: '', price: 100, sizes: ['28x30', '30x30', '32x32', '34x32', '36x32'],
      imgs: 8, flat: 4, chart: 8, clip: '', made: false,
      style: ['jet-black-clasp-polo', 'ash-grey-clasp-polo'],
      fabric: '14 oz black heavyweight denim, 100% cotton', fit: 'Stone wash with raw edges', model: "Model is 6'2, wearing 32x32",
      line: 'Heavy black denim, stone washed, with raw edges sweeping across both legs.'
    }
  };
  const ORDER = ['ash-grey-clasp-polo', 'jet-black-clasp-polo', 'indigo-pleated-jorts', 'light-indigo-pleated-jorts',
    'wavy-pleated-raw-denim-jacket', 'wavy-pleated-raw-denim-pants', 'spirit-denim'];
  const COLS = {
    'uniform-2': {
      name: 'UNIFORM 2', date: 'Aug 2026 · New', line: 'Clasp polos and pleated raw denim jorts. Made in Los Angeles.',
      panels: [{ v: 'uniform2' }, 'img/ig/u2-car.webp', 'img/ig/u2-wall2.webp'],
      look: ['u2-clasp', 'u2-car2', 'u2-pleat', 'u2-wall']
    },
    distorted: {
      name: '‘Distorted’', date: 'Apr 2026 · As worn by Khalid', line: 'Wavy pleated raw denim, cut and sewn in Los Angeles.',
      panels: ['img/ig/distorted.webp', 'img/ig/distorted-b.webp', 'img/ig/distorted-c.webp'],
      look: ['distorted-detail', 'k4'], worn: true
    },
    all: {
      name: 'Shop all', date: '7 pieces · 3 collections', line: 'Every piece from UNIFORM 2, ‘Distorted’ and ‘Rebirth’.',
      panels: ['img/ig/u2-car.webp', 'img/ig/distorted.webp', 'img/ig/rebirth.webp'],
      fades: ['img/ig/u2-wall2.webp', 'img/ig/distorted-c.webp', 'img/ig/k1.webp', 'img/ig/u2-car2.webp'],
      look: []
    },
    rebirth: {
      name: '‘Rebirth’', date: 'Apr 2025', line: 'Heavyweight black denim with raw edges.',
      panels: ['img/ig/rebirth.webp', 'img/p/spirit-denim-1.webp', 'img/ig/rebirth2.webp'],
      look: []
    }
  };
  const LOOK = {
    title: 'The ‘Distorted’ look', kicker: 'Worn by Khalid',
    line: 'The jacket and pants Khalid wore on stage. Get one piece or both.',
    imgs: [['k1', 1400, 1867], ['k2', 1080, 1440], ['k3', 1400, 1867], ['k4', 1179, 1571]],
    items: ['wavy-pleated-raw-denim-jacket', 'wavy-pleated-raw-denim-pants']
  };
  const fam = p => p.fam ? ORDER.filter(h => PRODUCTS[h].fam === p.fam) : [];
  /* ---------- welcome reward: one prize per shopper, applied to the bag automatically ---------- */
  /* Free shipping is the common prize so the margin holds; the brand would set its own prizes and odds. */
  const PRIZES = {
    ship: { label: 'Free shipping', line: 'Free shipping on your first order.', code: 'EARTHSHIP' },
    ten: { label: '10% off', line: '10% off your first order.', code: 'EARTH10' },
    fifteen: { label: '15% off', line: '15% off your first order.', code: 'EARTH15' }
  };
  const draw = () => { const r = Math.random(); return r < 0.6 ? 'ship' : r < 0.95 ? 'ten' : 'fifteen'; };
  const getReward = () => { try { const k = localStorage.getItem('dte-reward'); return PRIZES[k] ? k : null; } catch (e) { return null; } };
  let startGame = () => {};
  const FREE_SHIP = 150;
  const STORE = 'dte-bag';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const img = (h, n, small) => `img/p/${h}-${n}${small ? '-s' : ''}.webp`;
  const url = h => `product.html?p=${h}`;
  const curl = c => `collection.html?c=${c}`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = () => matchMedia('(max-width: 760px)').matches;
  const ICON_BAG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M5 8h14l-1 13H6L5 8Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6"/></svg>';

  const shipWindow = () => {
    const f = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const a = new Date(Date.now() + 14 * 864e5), b = new Date(Date.now() + 28 * 864e5);
    return `${f(a)} to ${f(b)}`;
  };
  const shipLine = p => p.made ? `Made for you in Los Angeles. Order today, ships ${shipWindow()}.` : 'In stock. Ships in 1 to 2 business days.';
  const payLine = n => `Or 4 interest-free payments of ${money(Math.round(n / 4 * 100) / 100)} with Shop Pay`;

  /* small helpers for modal focus handling */
  const trap = (e, box) => {
    const f = $$('button, a[href], input, select', box).filter(x => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  /* ---------- shell: header, side menu, footer, bag ---------- */
  const page = document.body.dataset.page;
  const header = $('#hd');
  header.innerHTML = `
    <div class="hd-in">
      <button class="hd-menu" type="button" aria-expanded="false" aria-controls="menu"><span class="bars" aria-hidden="true"></span><span class="hd-ml">Menu</span></button>
      <a class="hd-logo" href="index.html" aria-label="Down to Earth Studios home"><img src="img/brand/wordmark.png" width="800" height="88" alt=""><img class="w" src="img/brand/wordmark-w.png" width="800" height="88" alt=""></a>
      <button class="hd-bag" type="button" aria-controls="bag" aria-expanded="false" aria-label="Bag, 0 items">${ICON_BAG}<span class="n" aria-hidden="true">0</span></button>
    </div>`;

  const menu = document.createElement('div');
  menu.className = 'menu'; menu.id = 'menu'; menu.hidden = true;
  menu.innerHTML = `
    <div class="menu-scrim" data-mclose></div>
    <div class="menu-panel" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">
      <div class="menu-top"><span class="kicker">Menu</span><button type="button" class="x" data-mclose aria-label="Close menu">${ICON_X}</button></div>
      <div class="menu-body">
        <nav class="menu-main" aria-label="Shop">
          <a href="${curl('uniform-2')}">New in <span>UNIFORM 2</span></a>
          <a href="shop.html">Shop all</a>
          <a href="khalid.html">Worn by Khalid</a>
        </nav>
        <div class="menu-sub">
          <p class="kicker">Collections</p>
          <nav aria-label="Collections">
            <a href="${curl('uniform-2')}">UNIFORM 2</a>
            <a href="${curl('distorted')}">‘Distorted’</a>
            <a href="${curl('rebirth')}">‘Rebirth’</a>
          </nav>
        </div>
        <div class="menu-new">
          <p class="kicker">New in</p>
          <ul class="menu-prods">${ORDER.filter(h => PRODUCTS[h].col === 'uniform-2').map(h => `<li><a href="${url(h)}"><img src="${img(h, 1, 1)}" alt="" width="640" height="828" loading="lazy"><span>${esc(PRODUCTS[h].name)}</span><b>${money(PRODUCTS[h].price)}</b></a></li>`).join('')}</ul>
          <a class="btn sm menu-all" href="shop.html">Shop all 7 pieces</a>
        </div>
        <p class="menu-ig"><a href="https://www.instagram.com/downtoearth.studios/" rel="noopener" target="_blank">Instagram @downtoearth.studios</a></p>
      </div>
    </div>`;
  document.body.append(menu);

  const footer = $('#ft');
  footer.innerHTML = `
    <section class="list" id="list" aria-labelledby="list-h">
      <div class="list-in">
        <h2 id="list-h">First word on the next drop</h2>
        <p class="list-s">Join the list and pick a card for a welcome reward on your first order: free shipping, 10% or 15% off.</p>
        <form class="sub" novalidate>
          <label class="sr" for="sub-email">Email</label>
          <input id="sub-email" type="email" name="email" autocomplete="email" inputmode="email" placeholder="Email address" required maxlength="254">
          <button type="submit">Join</button>
          <p class="sub-msg" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
    <div class="ft-in">
      <img class="ft-mark" src="img/brand/mark-w.png" width="256" height="256" alt="">
      <nav aria-label="Footer">
        <a href="shop.html">Shop all</a>
        <a href="${curl('uniform-2')}">UNIFORM 2</a>
        <a href="${curl('distorted')}">‘Distorted’</a>
        <a href="${curl('rebirth')}">‘Rebirth’</a>
        <a href="khalid.html">Worn by Khalid</a>
        <a href="https://www.instagram.com/downtoearth.studios/" rel="noopener" target="_blank">Instagram</a>
      </nav>
      <p class="ft-small">Made in Los Angeles</p>
    </div>
    <div class="concept"><p>Concept by Jacob Gilliam for Down to Earth Studios. Not the live store. <a href="notes.html">What changed and why</a></p></div>`;

  const bag = document.createElement('aside');
  bag.className = 'bag'; bag.id = 'bag'; bag.hidden = true;
  bag.setAttribute('aria-label', 'Your bag');
  bag.innerHTML = `
    <div class="bag-scrim" data-close></div>
    <div class="bag-panel" role="dialog" aria-modal="true" aria-labelledby="bag-h" tabindex="-1">
      <div class="bag-top"><h2 id="bag-h">Your bag <span class="bag-c"></span></h2><button type="button" class="x" data-close aria-label="Close bag">${ICON_X}</button></div>
      <div class="ship"><p class="ship-t"></p><div class="ship-bar"><i></i></div></div>
      <ul class="bag-items"></ul>
      <div class="bag-up"></div>
      <div class="bag-foot">
        <p class="bag-sub"><span>Subtotal</span><b></b></p>
        <p class="bag-disc" hidden><span></span><b></b></p>
        <p class="bag-tot" hidden><span>Total before tax</span><b></b></p>
        <p class="bag-made"></p>
        <button type="button" class="btn bag-go">Checkout</button>
        <p class="bag-note" role="status" aria-live="polite"></p>
      </div>
    </div>`;
  document.body.append(bag);

  /* header state */
  const onScroll = () => header.classList.toggle('solid', page !== 'home' || scrollY > 40);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  /* side menu */
  const menuBtn = $('.hd-menu', header);
  const setMenu = open => {
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('on')); $('.menu-panel', menu).focus(); }
    else { menu.classList.remove('on'); setTimeout(() => { menu.hidden = true; }, reduced ? 0 : 280); }
    menuBtn.setAttribute('aria-expanded', open);
    document.documentElement.classList.toggle('lock', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('[data-mclose]') || e.target.closest('a')) setMenu(false); });

  /* bag state */
  let items = [];
  try { items = JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { items = []; }
  items = Array.isArray(items) ? items.filter(i => i && PRODUCTS[i.h] && PRODUCTS[i.h].sizes.includes(i.s) && i.q > 0) : [];
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(items)); } catch (e) { /* private mode */ } };
  const count = () => items.reduce((a, i) => a + i.q, 0);
  const total = () => items.reduce((a, i) => a + i.q * PRODUCTS[i.h].price, 0);
  let lastFocus = null;

  const renderBag = () => {
    const n = count();
    const nb = $('.hd-bag', header);
    $('.n', nb).textContent = n; nb.classList.toggle('has', n > 0); nb.setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`);
    $('.bag-c', bag).textContent = n ? `(${n})` : '';
    const t = total(), left = FREE_SHIP - t;
    const rw = getReward(), freeShip = rw === 'ship';
    $('.ship-t', bag).innerHTML = freeShip ? `<b>Free shipping</b> is on us. ${PRIZES.ship.code} is applied.`
      : !items.length ? `Free US shipping over ${money(FREE_SHIP)}`
      : left > 0 ? `You're <b>${money(left)}</b> away from free shipping` : 'Your order ships <b>free</b>';
    $('.ship-bar i', bag).style.width = (freeShip ? 100 : Math.min(100, t / FREE_SHIP * 100)) + '%';
    const pct = rw === 'ten' ? 0.1 : rw === 'fifteen' ? 0.15 : 0, off = Math.round(t * pct * 100) / 100;
    $('.bag-disc', bag).hidden = !off; $('.bag-tot', bag).hidden = !off;
    if (off) { $('.bag-disc span', bag).textContent = `${PRIZES[rw].code} applied · ${PRIZES[rw].label}`; $('.bag-disc b', bag).textContent = `−${money(off)}`; $('.bag-tot b', bag).textContent = money(Math.round((t - off) * 100) / 100); }
    $('.bag-items', bag).innerHTML = items.length ? items.map((i, k) => {
      const p = PRODUCTS[i.h];
      const fresh = justAdded === `${i.h}|${i.s}`;
      return `<li class="line${fresh ? ' fresh' : ''}">
        <a href="${url(i.h)}"><img src="${img(i.h, 1, 1)}" alt="" width="640" height="828"></a>
        <div><a class="line-n" href="${url(i.h)}">${esc(p.name)}</a><span class="line-s">Size ${esc(i.s)}${fresh ? '<span class="just">Just added</span>' : ''}</span>
          <div class="qty"><button type="button" data-q="${k}" data-d="-1" aria-label="One fewer ${esc(p.name)}">&minus;</button><span>${i.q}</span><button type="button" data-q="${k}" data-d="1" aria-label="One more ${esc(p.name)}">+</button></div></div>
        <b>${money(p.price * i.q)}</b>
      </li>`;
    }).join('') : `<li class="empty"><p>Your bag is empty.</p><a class="btn" href="shop.html">Shop all</a></li>`;
    $('.bag-sub b', bag).textContent = money(t);
    $('.bag-foot', bag).hidden = !items.length;
    $('.bag-made', bag).textContent = items.some(i => PRODUCTS[i.h].made) ? `UNIFORM 2 is made for you and ships ${shipWindow()}.` : 'Ships in 1 to 2 business days.';
    /* suggestions: links only, nothing added for you */
    const inBag = new Set(items.map(i => i.h));
    const sug = [...new Set([...items.flatMap(i => PRODUCTS[i.h].style), ...ORDER])].filter(h => !inBag.has(h)).slice(0, 3);
    $('.bag-up', bag).innerHTML = `<p class="up-h">${items.length ? 'Complete the look' : 'Start with these'}</p><ul class="up-row">${sug.map(h => `<li class="card" data-h="${h}"><div class="card-m"><a href="${url(h)}" tabindex="-1" aria-hidden="true"><img src="${img(h, 1, 1)}" alt="" width="640" height="828" loading="lazy"></a><button type="button" class="qa" aria-expanded="false" aria-label="Quick add ${esc(PRODUCTS[h].name)}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6"/></svg></button><div class="qa-p" hidden><p>Size</p><div class="chips">${PRODUCTS[h].sizes.map(sz => `<button type="button" data-qa="${sz}">${sz.replace(/x\d+$/, '')}</button>`).join('')}</div></div></div><a href="${url(h)}"><span>${esc(PRODUCTS[h].name)}</span><b>${money(PRODUCTS[h].price)}</b></a></li>`).join('')}</ul>`;
  };

  const openBag = () => {
    lastFocus = document.activeElement;
    bag.hidden = false; requestAnimationFrame(() => bag.classList.add('on'));
    $('.hd-bag', header).setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('lock');
    $('.bag-panel', bag).focus();
  };
  const closeBag = () => {
    bag.classList.remove('on'); $('.hd-bag', header).setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('lock');
    setTimeout(() => { bag.hidden = true; justAdded = null; renderBag(); $('.bag-note', bag).textContent = ''; }, reduced ? 0 : 280);
    if (lastFocus) lastFocus.focus();
  };
  let justAdded = null;
  const add = (h, s, open = true) => {
    const k = items.findIndex(i => i.h === h && i.s === s);
    const it = k >= 0 ? items.splice(k, 1)[0] : { h, s, q: 0 };
    it.q = Math.min(9, it.q + 1);
    items.unshift(it); justAdded = `${h}|${s}`;
    save(); renderBag();
    $('.bag-items', bag).scrollTop = 0;
    if (open && bag.hidden) openBag();
  };
  const checkout = () => {
    if (bag.hidden) openBag();
    $('.bag-note', bag).textContent = 'This is where Shopify checkout takes over. The concept stops here.';
  };
  $('.hd-bag', header).addEventListener('click', openBag);
  bag.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return closeBag();
    const q = e.target.closest('[data-q]');
    if (q) {
      const i = items[+q.dataset.q]; i.q = Math.min(9, i.q + +q.dataset.d);
      if (i.q < 1) items.splice(+q.dataset.q, 1);
      save(); renderBag(); return;
    }
    if (e.target.closest('.bag-go')) checkout();
  });
  renderBag();

  /* ---------- email forms ---------- */
  const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
  document.addEventListener('submit', e => {
    const f = e.target.closest('form.sub'); if (!f) return;
    e.preventDefault();
    const input = $('input[type=email]', f), msg = $('.sub-msg', f), v = input.value.trim();
    if (!v) { msg.textContent = 'Add your email to join the list.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
    if (!EMAIL.test(v) || v.length > 254) { msg.textContent = 'That email looks off. Check for a typo, like a missing dot.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
    input.removeAttribute('aria-invalid'); msg.textContent = '';
    startGame(v);
  });
  const syncList = () => {
    const rw = getReward(), list = $('#list');
    if (!list || !rw) return;
    $('.list-s', list).textContent = `You're on the list. Your ${PRIZES[rw].label.toLowerCase()} code ${PRIZES[rw].code} is already applied to your bag.`;
    $('.sub', list).hidden = true;
  };
  syncList();

  /* ---------- product cards ---------- */
  const card = h => {
    const p = PRODUCTS[h];
    return `<li class="card" data-h="${h}"><div class="card-m">
      <a class="card-img" href="${url(h)}" tabindex="-1" aria-hidden="true"><img src="${img(h, 1, 1)}" alt="" width="640" height="828" loading="lazy" decoding="async"><img class="alt" src="${img(h, p.flat, 1)}" alt="" width="640" height="640" loading="lazy" decoding="async">${p.badge ? `<span class="card-tag">${p.badge}</span>` : ''}</a>
      <button type="button" class="qa" aria-expanded="false" aria-label="Quick add ${esc(p.name)}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6"/></svg></button>
      <div class="qa-p" hidden><p>Quick add · pick a size</p><div class="chips">${p.sizes.map(sz => `<button type="button" data-qa="${sz}">${sz}</button>`).join('')}</div></div>
    </div><a class="card-link" href="${url(h)}"><span class="card-row"><span class="card-n">${esc(p.name)}</span><span class="card-p">${money(p.price)}</span></span>${p.fam ? `<span class="card-c">${fam(p).map(x => `<i class="dot ${PRODUCTS[x].dot}${x === h ? ' on' : ''}"></i>`).join('')}<span>${fam(p).length} colors</span></span>` : ''}</a></li>`;
  };
  const closeQA = except => $$('.card .qa-p:not([hidden])').forEach(x => { if (x !== except) { x.hidden = true; x.previousElementSibling.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('click', e => {
    const q = e.target.closest('.qa');
    if (q) { const pnl = q.nextElementSibling; closeQA(pnl); pnl.hidden = !pnl.hidden; q.setAttribute('aria-expanded', !pnl.hidden); if (!pnl.hidden) $('button', pnl).focus(); return; }
    const sz = e.target.closest('[data-qa]');
    if (sz) { add(sz.closest('.card').dataset.h, sz.dataset.qa); closeQA(); return; }
    if (!e.target.closest('.qa-p')) closeQA();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeQA(); });
  $$('[data-grid]').forEach(g => {
    const k = g.dataset.grid;
    if (k === 'more' || k === 'col') return;
    const list = k === 'all' ? ORDER : COLS[k] ? ORDER.filter(h => PRODUCTS[h].col === k) : k.split(',');
    g.innerHTML = list.map(card).join('');
  });

  /* ---------- hero / film ---------- */
  const heroV = $('.hero video');
  if (heroV) {
    heroV.muted = true; heroV.defaultMuted = true; heroV.autoplay = true; heroV.preload = 'auto';
    const go = () => { if (heroV.paused && !heroV.dataset.user) heroV.play().catch(() => {}); };
    go(); heroV.addEventListener('loadeddata', go, { once: true }); heroV.addEventListener('canplay', go, { once: true });
    ['pointerdown', 'touchstart', 'scroll', 'keydown'].forEach(ev => addEventListener(ev, go, { once: true, passive: true }));
    const on = () => heroV.classList.add('on');
    heroV.addEventListener('playing', on);
    if (!heroV.paused && heroV.currentTime > 0) on();
    const tg = $('.hero-pause');
    if (tg) {
      const st = () => { tg.hidden = !heroV.classList.contains('on'); tg.textContent = heroV.paused ? 'Play' : 'Pause'; tg.setAttribute('aria-label', heroV.paused ? 'Play background video' : 'Pause background video'); };
      tg.addEventListener('click', () => { heroV.dataset.user = heroV.paused ? '' : '1'; heroV.paused ? heroV.play() : heroV.pause(); });
      heroV.addEventListener('playing', st); heroV.addEventListener('pause', st); st();
    }
  }

  let sheetOpen = null, popClose = null;
  let seen = false;
  try { seen = getReward() || sessionStorage.getItem('dte-pop'); } catch (e) { seen = false; }
  let showPop = () => {};
  if (page !== 'notes') {
    const pop = document.createElement('div');
    pop.className = 'pop'; pop.hidden = true;
    pop.innerHTML = `<div class="pop-scrim" data-pclose></div>
      <div class="pop-in" role="dialog" aria-modal="true" aria-labelledby="pop-h" tabindex="-1">
        <img class="pop-img" src="img/ig/u2-car.webp" alt="Two models in the clasp polos and pleated jorts beside a red convertible" width="1400" height="1811" loading="lazy">
        <div class="pop-body">
          <button type="button" class="x" data-pclose aria-label="Close">${ICON_X}</button>
          <div class="pg" data-step="pick">
            <p class="kicker">Welcome to Down to Earth</p>
            <h2 id="pop-h">Pick a card</h2>
            <p class="pop-s">Every card wins something on your first order. Tap one.</p>
            <div class="pg-cards" role="group" aria-label="Cards">${[0, 1, 2].map(i => `<button type="button" class="pg-c" data-c="${i}" aria-label="Card ${i + 1}"><span class="pg-back"><img src="img/brand/mark-w.png" alt="" width="256" height="256"></span><span class="pg-face"></span></button>`).join('')}</div>
            <button type="button" class="pop-no" data-pclose>No thanks</button>
          </div>
          <div class="pg" data-step="email" hidden>
            <p class="kicker">You won</p>
            <h2 class="pg-won"></h2>
            <p class="pop-s">Where should we send your code? You'll also get first word on new drops.</p>
            <form class="pf" data-f="email" novalidate><label class="sr" for="pg-email">Email</label>
              <input id="pg-email" type="email" autocomplete="email" inputmode="email" placeholder="Email address" required maxlength="254"><button type="submit">Claim it</button>
              <p class="pf-msg" role="alert"></p></form>
            <p class="pg-fine">Unsubscribe anytime.</p>
          </div>
          <div class="pg" data-step="sms" hidden>
            <p class="kicker">One more thing</p>
            <h2>Get a text when the next drop goes live</h2>
            <p class="pop-s">Texts go out before the drop opens to everyone.</p>
            <form class="pf" data-f="sms" novalidate><label class="sr" for="pg-tel">Phone number</label>
              <input id="pg-tel" type="tel" autocomplete="tel-national" inputmode="tel" placeholder="(213) 555-0142" required maxlength="14"><button type="submit">Text me</button>
              <p class="pf-msg" role="alert"></p></form>
            <button type="button" class="pop-no" data-skip>No thanks, just the code</button>
            <p class="pg-fine">By signing up, you agree to receive recurring automated marketing texts from Down to Earth Studios at this number. Consent is not a condition of purchase. Msg and data rates may apply. Msg frequency varies. Reply STOP to cancel, HELP for help.</p>
          </div>
          <div class="pg" data-step="done" hidden>
            <p class="kicker">You're in</p>
            <h2 class="pg-code"></h2>
            <p class="pop-s pg-line"></p>
            <button type="button" class="btn pg-go" data-pclose>Start shopping</button>
          </div>
        </div>
      </div>`;
    document.body.append(pop);
    let shown = false, back = null, prize = null, preEmail = '';
    const step = k => { $$('.pg', pop).forEach(x => { x.hidden = x.dataset.step !== k; }); const f = $(`.pg[data-step="${k}"] input`, pop); if (f) f.focus(); };
    const close = () => {
      pop.classList.remove('on'); setTimeout(() => { pop.hidden = true; }, reduced ? 0 : 250);
      document.documentElement.classList.remove('lock'); popClose = null;
      try { sessionStorage.setItem('dte-pop', '1'); } catch (e) { /* ignore */ }
      if (back) back.focus();
    };
    const reset = () => {
      prize = null;
      $$('.pg-c', pop).forEach(c => { c.classList.remove('flip', 'pick'); c.disabled = false; $('.pg-face', c).textContent = ''; });
      $$('.pf', pop).forEach(f => { f.reset(); $('.pf-msg', f).textContent = ''; $('input', f).removeAttribute('aria-invalid'); });
      step('pick');
    };
    const show = force => {
      if (!force && (shown || seen || !bag.hidden || !menu.hidden || sheetOpen)) return;
      if (force) { if (!bag.hidden) closeBag(); if (!menu.hidden) setMenu(false); reset(); $('.pg[data-step="pick"] .pop-s', pop).textContent = 'Every card wins something on your first order. Tap one.'; }
      shown = true; back = document.activeElement; removeEventListener('scroll', check);
      pop.hidden = false; requestAnimationFrame(() => pop.classList.add('on'));
      document.documentElement.classList.add('lock'); $('.pop-in', pop).focus(); popClose = close;
    };
    const check = () => { if (scrollY > (document.documentElement.scrollHeight - innerHeight) * 0.3) show(); };
    if (!seen) { addEventListener('scroll', check, { passive: true }); setTimeout(show, 7000); }
    showPop = () => { preEmail = ''; show(true); };
    startGame = em => {
      if (getReward()) { syncList(); return; }
      preEmail = em; show(true); preEmail = em;
      $('.pg[data-step="pick"] .pop-s', pop).textContent = "You're on the list. Every card wins something on your first order. Tap one.";
    };
    pop.addEventListener('click', e => {
      if (e.target.closest('[data-pclose]')) return close();
      if (e.target.closest('[data-skip]')) return finish();
      const c = e.target.closest('.pg-c');
      if (c && !prize) {
        prize = draw();
        const rest = Object.keys(PRIZES).filter(k => k !== prize);
        $$('.pg-c', pop).forEach(x => {
          const k = x === c ? prize : rest.shift();
          $('.pg-face', x).textContent = PRIZES[k].label;
          x.disabled = true; x.classList.toggle('pick', x === c);
        });
        c.classList.add('flip');
        setTimeout(() => $$('.pg-c:not(.pick)', pop).forEach(x => x.classList.add('flip')), reduced ? 0 : 450);
        setTimeout(() => { $('.pg-won', pop).textContent = PRIZES[prize].label; step(preEmail ? 'sms' : 'email'); }, reduced ? 200 : 1400);
      }
    });
    const finish = () => {
      $('.pg-code', pop).textContent = `Your code: ${PRIZES[prize].code}`;
      $('.pg-line', pop).textContent = `${PRIZES[prize].line} It's already applied to your bag, so there's nothing to copy.`;
      try { localStorage.setItem('dte-reward', prize); } catch (er) { /* ignore */ }
      renderBag(); syncList(); step('done');
    };
    $('#pg-tel', pop).addEventListener('input', e => {
      const d = e.target.value.replace(/\D/g, '').replace(/^1(?=\d)/, '').slice(0, 10);
      e.target.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d.length ? `(${d}` : '';
    });
    pop.addEventListener('submit', e => {
      const f = e.target.closest('.pf'); if (!f) return;
      e.preventDefault();
      const input = $('input', f), msg = $('.pf-msg', f), v = input.value.trim();
      const bad = t => { msg.textContent = t; input.setAttribute('aria-invalid', 'true'); input.focus(); };
      if (f.dataset.f === 'email') {
        if (!v) return bad('Add your email to claim your prize.');
        if (!EMAIL.test(v) || v.length > 254) return bad('That email looks off. Check for a typo, like a missing dot.');
        input.removeAttribute('aria-invalid'); msg.textContent = ''; step('sms');
      } else {
        const d = v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
        if (d.length !== 10) return bad('Enter a 10 digit US number, like (213) 555-0142.');
        input.removeAttribute('aria-invalid'); msg.textContent = ''; finish();
      }
    });
  }

  /* ---------- shared product-page pieces ---------- */
  /* gallery: 4:5 slides sized by height, so photos are never cropped and the next one peeks in */
  const gallery = (root, n) => {
    const track = $('.gal-track', root), num = $('.gal-n > span', root), prev = $('.gal-arr.prev', root), next = $('.gal-arr.next', root);
    const step = () => { const s = track.children[0]; return s ? s.getBoundingClientRect().width + 4 : track.clientWidth; };
    const at = () => Math.min(n - 1, Math.round(track.scrollLeft / step()));
    const sync = () => {
      const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      num.textContent = end ? n : at() + 1;
      prev.disabled = track.scrollLeft < 2; next.disabled = end;
    };
    const go = d => track.scrollBy({ left: d * step(), behavior: reduced ? 'auto' : 'smooth' });
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  };
  const galleryHTML = (label, slides, cap) => `
    <div class="gal" role="region" aria-roledescription="carousel" aria-label="${esc(label)}">
      <ul class="gal-track" tabindex="0">${slides.join('')}</ul>
      <button type="button" class="gal-arr prev" aria-label="Previous photo"></button>
      <button type="button" class="gal-arr next" aria-label="Next photo"></button>
      <p class="gal-cap"><span class="gal-n" aria-hidden="true"><span>1</span> / ${slides.length}</span>${cap ? `<span class="gal-m">${esc(cap)}</span>` : ''}</p>
    </div>`;

  /* pinned bar: shows once the main button scrolls away */
  const pinBar = (target, html) => {
    const bar = document.createElement('div');
    bar.className = 'sticky';
    bar.innerHTML = html;
    document.body.append(bar);
    new IntersectionObserver(([en]) => {
      const past = !en.isIntersecting;
      bar.classList.toggle('on', past); document.body.classList.toggle('has-sticky', past);
    }).observe(target);
    return bar;
  };

  /* phone size sheet: pick a size and it goes in the bag */
    const sizeSheet = (p, onPick) => {
    const sh = document.createElement('div');
    sh.className = 'szs'; sh.hidden = true;
    sh.innerHTML = `<div class="szs-scrim" data-sclose></div>
      <div class="szs-in" role="dialog" aria-modal="true" aria-labelledby="szs-h" tabindex="-1">
        <div class="szs-top"><div><p id="szs-h">Select a size</p><span>${esc(p.name)} · ${money(p.price)}</span></div><button type="button" class="x" data-sclose aria-label="Close">${ICON_X}</button></div>
        <div class="chips big n${p.sizes.length}">${p.sizes.map(s => `<button type="button" data-pick="${s}">${s}</button>`).join('')}</div>
        <p class="szs-note">${esc(p.model)}</p>
      </div>`;
    document.body.append(sh);
    const close = () => { sh.classList.remove('on'); setTimeout(() => { sh.hidden = true; }, reduced ? 0 : 250); document.documentElement.classList.remove('lock'); sheetOpen = null; };
    sh.addEventListener('click', e => {
      if (e.target.closest('[data-sclose]')) return close();
      const b = e.target.closest('[data-pick]');
      if (b) { close(); onPick(b.dataset.pick); }
    });
    return () => { sh.hidden = false; requestAnimationFrame(() => sh.classList.add('on')); document.documentElement.classList.add('lock'); $('.szs-in', sh).focus(); sheetOpen = close; };
  };

  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (popClose) popClose();
      else if (sheetOpen) sheetOpen();
      else if (!bag.hidden) closeBag();
      else if (!menu.hidden) { setMenu(false); menuBtn.focus(); }
      else if (chart && !chart.hidden) closeChart();
    }
    if (e.key === 'Tab') {
      if (popClose) trap(e, $('.pop-in'));
      else if (!bag.hidden) trap(e, $('.bag-panel', bag));
      else if (!menu.hidden) trap(e, $('.menu-panel', menu));
    }
  });

  /* ---------- collection page ---------- */
  if (page === 'collection') {
    const q = document.body.dataset.c || new URLSearchParams(location.search).get('c');
    const k = COLS[q] ? q : 'uniform-2';
    const c = COLS[k];
    const list = k === 'all' ? ORDER : ORDER.filter(h => PRODUCTS[h].col === k);
    const fd = c.fades || [c.look[1] ? `img/ig/${c.look[1]}.webp` : c.panels[2], c.look[0] ? `img/ig/${c.look[0]}.webp` : c.panels[1], c.look[2] ? `img/ig/${c.look[2]}.webp` : c.panels[0], c.look[3] ? `img/ig/${c.look[3]}.webp` : c.panels[1]];
    document.title = `${c.name} · Down to Earth Studios`;
    $('#col-hero').innerHTML = `
      <div class="cb-panels">${fd.slice(0, 2).map(x => `<img class="fade" src="${x}" alt="" width="1400" height="1750" loading="lazy" decoding="async">`).join('')}${c.panels.map((x, i) => x.v
        ? `<video data-src="media/${x.v}.mp4" poster="media/${x.v}-poster.webp" muted playsinline loop preload="none" width="720" height="900" aria-hidden="true"></video>`
        : `<img src="${x}" alt="" width="1400" height="1750" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`).join('')}${fd.slice(2).map(x => `<img class="fade" src="${x}" alt="" width="1400" height="1750" loading="lazy" decoding="async">`).join('')}</div>
      <div class="cb-txt">
        <p class="kicker">${c.date}</p>
        <h1>${c.name}</h1>
        <p>${c.line}</p>
      </div>`;
    $('#col-count').textContent = `${list.length} piece${list.length === 1 ? '' : 's'}`;
    const grid = $('[data-grid="col"]');
    grid.innerHTML = list.map(card).join('');
    grid.classList.toggle('few', list.length < 3);
    const look = $('#col-look');
    if (c.look.length) {
      look.innerHTML = `<div class="sec-top"><h2>The lookbook</h2></div>${galleryHTML(`${c.name} lookbook`, [...c.look, ...c.panels.filter(x => !x.v && x.startsWith('img/ig/')).map(x => x.slice(7, -5))].map(x => `<li class="gal-s"><img src="img/ig/${x}.webp" alt="" width="1400" height="1750" loading="lazy" decoding="async"></li>`), '').replace('class="gal"', 'class="gal strip"')}
        ${c.worn ? `<a class="kh" href="khalid.html"><img src="img/ig/k1.webp" alt="" width="1400" height="1867" loading="lazy"><img src="img/ig/k2.webp" alt="" width="1080" height="1440" loading="lazy"><img src="img/ig/k3.webp" alt="" width="1400" height="1867" loading="lazy"><span class="kh-t"><span class="kicker">Worn by Khalid</span><b>Get the ‘Distorted’ look</b><span class="btn light">Shop the look</span></span></a>` : ''}`;
      gallery($('.gal', look), $$('.gal-s', look).length);
    } else look.remove();
    $$('.cnav a').forEach(a => { if (a.getAttribute('href') === (k === 'all' ? 'shop.html' : curl(k))) a.setAttribute('aria-current', 'page'); });
  }

  /* ---------- product page ---------- */
  let chart = null, closeChart = () => {};
  if (page === 'pdp') {
    const h = new URLSearchParams(location.search).get('p');
    const H = PRODUCTS[h] ? h : 'jet-black-clasp-polo';
    const p = PRODUCTS[H];
    const col = COLS[p.col];
    document.title = `${p.name} · Down to Earth Studios`;
    let size = null;
    const slides = [];
    for (let n = 1; n <= p.imgs; n++) {
      if (p.skip && p.skip.includes(n)) continue;
      if (n === 3 && p.clip) slides.push(`<li class="gal-s vid"><video data-src="media/${p.clip}.mp4" poster="media/${p.clip}-poster.webp" muted playsinline loop preload="none" width="720" height="900" aria-label="${esc(col.name)} campaign clip"></video></li>`);
      const flat = n >= p.flat || n === p.chart;
      slides.push(`<li class="gal-s${flat ? ' flat' : ''}"><img src="${img(H, n)}" alt="${n === p.chart ? `${esc(p.name)} size chart` : `${esc(p.name)}, photo ${n}`}" width="1200" height="1500" ${n > 2 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></li>`);
    }
    $('#pdp').innerHTML = galleryHTML(`${p.name} photos`, slides, p.model) + `
      <div class="info">
        <div class="info-in">
          <p class="drop"><a href="${curl(p.col)}">${esc(col.name)}</a>${p.badge ? `<span class="tag">${p.badge}</span>` : ''}</p>
          <div class="ttl"><h1>${esc(p.name)}</h1><p class="price">${money(p.price)}</p></div>
          <p class="pay">${payLine(p.price)}</p>
          ${p.fam ? `<div class="cw"><p class="cw-h">Color <span>${esc(p.color)}</span></p><ul class="cw-row">${fam(p).map(x => `<li><a href="${url(x)}"${x === H ? ' aria-current="true"' : ''} aria-label="${esc(PRODUCTS[x].color)}" title="${esc(PRODUCTS[x].color)}"><i class="dot ${PRODUCTS[x].dot}"></i></a></li>`).join('')}</ul></div>` : ''}
          <p class="fitrow"><b>Fit</b> ${esc(p.fit)}</p>
          <fieldset class="sizes"><legend class="sr">Size</legend>
            <div class="sz-top"><span>Size <span class="sz-pick"></span></span>${p.chart ? '<button type="button" class="link sg">Size chart</button>' : ''}</div>
            <div class="chips big n${p.sizes.length}">${p.sizes.map(s => `<button type="button" aria-pressed="false" data-size="${s}">${s}</button>`).join('')}</div>
          </fieldset>
          <button type="button" class="btn atc" id="atc">Select a size</button>
          <button type="button" class="btn ghost buy-now">Buy it now</button>
          <p class="sz-err" role="alert"></p>
          <ul class="rows">
            <li><i class="${p.made ? 'mto' : 'rts'}" aria-hidden="true"></i>${shipLine(p)}</li>
            <li>Free US shipping over ${money(FREE_SHIP)}</li>
          </ul>
          ${p.col === 'distorted' ? `<a class="proof" href="khalid.html"><img src="img/ig/k1.webp" alt="" width="1400" height="1867" loading="lazy"><span><b>As worn by Khalid</b>See the full look on stage</span></a>` : ''}
          <div class="sw"><p class="sw-h">Complete the look</p>
            <ul class="sw-row">${p.style.filter(x => !p.fam || PRODUCTS[x].fam !== p.fam).map(x => `<li><a href="${url(x)}"><img src="${img(x, 1, 1)}" alt="" width="640" height="828" loading="lazy"><span>${esc(PRODUCTS[x].name)}</span><b>${money(PRODUCTS[x].price)}</b></a></li>`).join('')}</ul>
          </div>
          <div class="acc">
            <details><summary>Details</summary><p>${esc(p.line)}</p><ul><li>${esc(p.fabric)}</li><li>${esc(p.fit)}</li><li>${esc(p.model)}</li></ul></details>
            <details><summary>Shipping</summary><p>${p.made ? 'Every UNIFORM 2 piece is cut and sewn in Los Angeles after you order, so it ships in 2 to 4 weeks. You get tracking the day it leaves.' : 'Ships in 1 to 2 business days with tracking.'} Free US shipping over ${money(FREE_SHIP)}.</p></details>
            <details><summary>Care</summary><p>${p.fabric.includes('denim') ? 'Raw denim: wear it a while before the first wash. Cold, inside out, hang dry.' : 'Cold wash, inside out, hang dry.'}</p></details>
          </div>
        </div>
      </div>`;
    gallery($('#pdp .gal'), slides.length);

    /* worn: the campaign, edge to edge */
    const WORN = p.col === 'distorted'
      ? { h: 'Worn in ‘Distorted’', imgs: ['distorted-b', 'distorted', 'k1'] }
      : p.col === 'uniform-2'
        ? { h: 'Worn in UNIFORM 2', imgs: ['u2-car', 'u2-wall', 'u2-car2'] }
        : { h: 'Worn in ‘Rebirth’', imgs: ['rebirth2', 'rebirth'] };
    $('#worn').innerHTML = `<div class="worn-in"><div class="sec-top"><h2>${WORN.h}</h2><a class="btn ghost sm" href="${curl(p.col)}">Shop the collection</a></div>
      ${galleryHTML(WORN.h, WORN.imgs.map(k => `<li class="gal-s"><img src="img/ig/${k}.webp" alt="" width="1400" height="1750" loading="lazy" decoding="async"></li>`), '').replace('class="gal"', 'class="gal strip"')}</div>`;
    gallery($('#worn .gal'), WORN.imgs.length);
    const more = $('[data-grid="more"]');
    if (more) more.innerHTML = ORDER.filter(x => x !== H).slice(0, 4).map(card).join('');

    /* size + add */
    const atc = $('#atc'), err = $('.sz-err');
    let bar;
    const setSize = s => {
      size = s;
      $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', b.dataset.size === s));
      $('.sz-pick').textContent = s ? `· ${s}` : '';
      atc.textContent = s ? `Add to bag · ${money(p.price)}` : 'Select a size'; atc.classList.toggle('ready', !!s); err.textContent = '';
      if (bar) { $('.st-go', bar).textContent = s ? 'Add to bag' : 'Select a size'; $('.st-go', bar).classList.toggle('ready', !!s); }
    };
    document.addEventListener('click', e => { const b = e.target.closest('[data-size]'); if (b) setSize(b.dataset.size); });
    atc.addEventListener('click', () => {
      if (!size) { err.textContent = 'Pick a size first. Not sure? The size chart has measurements.'; $('[data-size]').focus(); return; }
      add(H, size);
    });
    $('.buy-now').addEventListener('click', () => {
      if (!size) { err.textContent = 'Pick a size first, then you go straight to checkout.'; $('[data-size]').focus(); return; }
      add(H, size, false); checkout();
    });

    /* pinned bar: desktop gets the sizes inline, phones get a size sheet */
    const openSheet = sizeSheet(p, s => { setSize(s); add(H, s); });
    bar = pinBar(atc, `<img src="${img(H, 1, 1)}" alt="" width="640" height="828"><div class="st-n"><b>${esc(p.name)}</b><span>${money(p.price)}</span></div>
      <div class="st-sz chips" role="group" aria-label="Size">${p.sizes.map(s => `<button type="button" aria-pressed="false" data-size="${s}">${s}</button>`).join('')}</div>
      <button type="button" class="btn st-go">Select a size</button>`);
    $('.st-go', bar).addEventListener('click', () => {
      if (size) return add(H, size);
      if (phone()) return openSheet();
      const c = $('.st-sz', bar); c.classList.add('nudge'); setTimeout(() => c.classList.remove('nudge'), 600); $('button', c).focus();
    });

    /* size chart */
    if (p.chart) {
      chart = document.createElement('div');
      chart.className = 'sheet'; chart.hidden = true;
      chart.innerHTML = `<div class="sheet-in" role="dialog" aria-modal="true" aria-labelledby="sg-h" tabindex="-1"><div class="bag-top"><h2 id="sg-h">Size chart</h2><button type="button" class="x" aria-label="Close size chart">${ICON_X}</button></div>
        <img src="${img(H, p.chart)}" alt="${esc(p.name)} size chart in inches" width="1200" height="1000"><p>${esc(p.model)}. Measurements in inches, taken flat.</p></div>`;
      document.body.append(chart);
      let back = null;
      closeChart = () => { chart.hidden = true; document.documentElement.classList.remove('lock'); if (back) back.focus(); };
      $('.sg').addEventListener('click', e => { back = e.currentTarget; chart.hidden = false; document.documentElement.classList.add('lock'); $('.sheet-in', chart).focus(); });
      chart.addEventListener('click', e => { if (e.target === chart || e.target.closest('.x')) closeChart(); });
    }
  }

  /* ---------- shop the look (Khalid page): same layout as a product page ---------- */
  if (page === 'look') {
    const sel = {};
    const slides = LOOK.imgs.map(([k, w, hh], i) => `<li class="gal-s"><img src="img/ig/${k}.webp" alt="Khalid on stage in the ‘Distorted’ jacket and pants, photo ${i + 1}" width="${w}" height="${hh}" ${i > 1 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></li>`);
    const both = LOOK.items.reduce((a, h) => a + PRODUCTS[h].price, 0);
    $('#look').innerHTML = galleryHTML('Khalid photos', slides, 'Photo @worldfamousmuriel') + `
      <div class="info">
        <div class="info-in">
          <p class="drop"><a href="${curl('distorted')}">‘Distorted’</a><span class="tag">${LOOK.kicker}</span></p>
          <div class="ttl"><h1>${LOOK.title}</h1><p class="price">From ${money(Math.min(...LOOK.items.map(h => PRODUCTS[h].price)))}</p></div>
          <p class="pay">${LOOK.line}</p>
          <ul class="lk">${LOOK.items.map(h => {
            const p = PRODUCTS[h];
            return `<li class="lk-i" data-h="${h}">
              <a class="lk-img" href="${url(h)}"><img src="${img(h, 1, 1)}" alt="" width="640" height="828" loading="lazy"></a>
              <div class="lk-in">
                <p class="lk-t"><a href="${url(h)}">${esc(p.name)}</a><span>${money(p.price)}</span></p>
                <div class="chips" role="group" aria-label="Size for ${esc(p.name)}">${p.sizes.map(s => `<button type="button" aria-pressed="false" data-lk="${s}">${s}</button>`).join('')}</div>
              </div>
            </li>`;
          }).join('')}</ul>
          <button type="button" class="btn atc" id="atc">Pick a size to add</button>
          <button type="button" class="btn ghost buy-now">Buy it now</button>
          <p class="sz-err" role="alert"></p>
          <ul class="rows">
            <li><i class="rts" aria-hidden="true"></i>In stock. Ships in 1 to 2 business days.</li>
            <li>Free US shipping over ${money(FREE_SHIP)}</li>
          </ul>
          <p class="wb-ig">Via <a href="https://www.instagram.com/thegr8khalid/" target="_blank" rel="noopener">@thegr8khalid</a> · Photo <a href="https://www.instagram.com/worldfamousmuriel/" target="_blank" rel="noopener">@worldfamousmuriel</a></p>
        </div>
      </div>`;
    gallery($('#look .gal'), slides.length);
    const atc = $('#atc'), err = $('.sz-err');
    let bar;
    const label = () => {
      const hs = Object.keys(sel), sum = hs.reduce((a, h) => a + PRODUCTS[h].price, 0);
      const t = !hs.length ? 'Pick a size to add' : hs.length === 2 ? `Add both · ${money(sum)}` : `Add to bag · ${money(sum)}`;
      atc.textContent = t; atc.classList.toggle('ready', hs.length > 0);
      if (bar) { $('.st-go', bar).textContent = hs.length ? t.split(' · ')[0] : 'Choose sizes'; $('.st-n span', bar).textContent = hs.length ? money(sum) : `${money(both)} for both`; }
    };
    $('.lk').addEventListener('click', e => {
      const c = e.target.closest('[data-lk]'); if (!c) return;
      const row = c.closest('.lk-i'), h = row.dataset.h;
      const on = sel[h] !== c.dataset.lk;
      if (on) sel[h] = c.dataset.lk; else delete sel[h];
      $$('[data-lk]', row).forEach(x => x.setAttribute('aria-pressed', on && x === c));
      row.classList.toggle('picked', on); err.textContent = ''; label();
    });
    const addSel = () => {
      const hs = Object.keys(sel);
      if (!hs.length) { err.textContent = 'Pick a size for the jacket, the pants, or both.'; $('[data-lk]').focus(); return false; }
      hs.forEach(h => add(h, sel[h], false)); openBag(); return true;
    };
    atc.addEventListener('click', addSel);
    $('.buy-now').addEventListener('click', () => { if (addSel()) checkout(); });
    bar = pinBar(atc, `<img src="img/ig/k1.webp" alt="" width="1400" height="1867"><div class="st-n"><b>${LOOK.title}</b><span>${money(both)} for both</span></div>
      <button type="button" class="btn st-go">Choose sizes</button>`);
    $('.st-go', bar).addEventListener('click', () => {
      if (Object.keys(sel).length) return addSel();
      $('.lk').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
    const more = $('[data-grid="more"]');
    if (more) more.innerHTML = ORDER.filter(x => !LOOK.items.includes(x)).slice(0, 4).map(card).join('');
  }

  /* ---------- demo panel (concept only, would not ship) ---------- */
  if (page !== 'notes') {
    const demo = document.createElement('div');
    demo.className = 'demo';
    demo.innerHTML = `<button type="button" class="demo-tg" aria-expanded="false">Demo</button>
      <div class="demo-p" hidden>
        <p class="demo-h">Try the store</p>
        <button type="button" data-demo="pop">Play the signup game</button>
        <button type="button" data-demo="bag">Open the bag with a piece in it</button>
        <a href="khalid.html">Shop Khalid's look</a>
        <button type="button" data-demo="reset">Reset the demo</button>
        <a class="demo-n" href="notes.html">What changed and why</a>
      </div>`;
    document.body.append(demo);
    const tg = $('.demo-tg', demo), panel = $('.demo-p', demo);
    const set = o => { panel.hidden = !o; tg.setAttribute('aria-expanded', o); };
    tg.addEventListener('click', () => set(panel.hidden));
    demo.addEventListener('click', e => {
      const b = e.target.closest('[data-demo]'); if (!b) return;
      set(false);
      const k = b.dataset.demo;
      if (k === 'pop') showPop();
      if (k === 'bag') { if (!items.length) add('jet-black-clasp-polo', 'L'); else openBag(); }
      if (k === 'reset') { try { localStorage.removeItem(STORE); localStorage.removeItem('dte-joined'); localStorage.removeItem('dte-reward'); sessionStorage.removeItem('dte-pop'); } catch (er) { /* ignore */ } location.reload(); }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) set(false); });
  }

  /* ---------- every looping video: load and play only on screen ---------- */
  const vids = $$('video[data-src]');
  if (vids.length) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      const v = en.target;
      if (en.isIntersecting && !reduced) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: '150px' });
    vids.forEach(v => { v.muted = true; io.observe(v); });
  }
})();
