(() => {
  'use strict';

  /* ---------- the product (from the live listing) ---------- */
  const CUP = { h: 'cap-cup', name: 'EDW Cap Cup', price: 99, imgs: 8 };
  const REELS = [
    { id: 'DfQoIqlTg08', by: 'bb', cap: 'Is this the coolest coffee cup you’ve ever seen?' },
    { id: 'DfoUiPYTGNm', by: 'bb', cap: 'Morning POV with the coolest coffee cups about!' },
    { id: 'Dg_CKhdzFHf', by: 'edw', cap: 'DETAILS. Everything done by hand' },
    { id: 'DgMYSTvzJmk', by: 'bb', cap: 'The Pre Gym Coffee always goes hard' },
    { id: 'DgyBE1vBbpO', by: 'bb', cap: 'Was clearly feeling myself with this one! From the fit to the coffee all 🔥' },
    { id: 'DhL-NHTzrLJ', by: 'edw', cap: 'Trust the process' }
  ];
  const HANDLE = { edw: 'eight_dayweek', bb: 'thebaldbarista_' };

  /* ---------- placeholders the brand would set ---------- */
  const PRIZES = {
    ship: { label: 'Free shipping', line: 'Free shipping on your first order.', code: 'EDWSHIP' },
    ten: { label: '10% off', line: '10% off your first order.', code: 'EDW10' },
    fifteen: { label: '15% off', line: '15% off your first order.', code: 'EDW15' }
  };
  const draw = () => { const r = Math.random(); return r < 0.6 ? 'ship' : r < 0.95 ? 'ten' : 'fifteen'; };
  const FREE_SHIP = 150;

  /* ---------- storage ---------- */
  const K = { bag: 'edw-bag', reward: 'edw-reward', pop: 'edw-pop', mode: 'edw-mode', hero: 'edw-hero' };
  const get = (s, k) => { try { return s.getItem(k); } catch (e) { return null; } };
  const put = (s, k, v) => { try { s.setItem(k, v); } catch (e) { /* private mode */ } };
  const drop = (s, k) => { try { s.removeItem(k); } catch (e) { /* ignore */ } };
  const getReward = () => { const k = get(localStorage, K.reward); return PRIZES[k] ? k : null; };
  const saved = get(localStorage, K.mode);
  /* No Demo choice saved: follow the real clock. Drop mode for the 12-hour window, the timer page otherwise. */
  const inWindow = Date.now() >= Date.parse('2026-12-26T18:00:00+10:00') && Date.now() < Date.parse('2026-12-27T06:00:00+10:00');
  const mode = saved === 'live' || saved === 'pre' ? saved : (inWindow ? 'live' : 'pre');
  document.documentElement.dataset.mode = mode;
  const live = mode === 'live';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const img = (n, small) => `img/p/${CUP.h}-${n}${small ? '-s' : ''}.webp`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ICON_BAG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M5 8h14l-1 13H6L5 8Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6"/></svg>';
  const ICON_IG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>';

  /* real policy: dispatched from Queensland within 14 days */
  const dispatchBy = () => new Date(Date.now() + 14 * 864e5).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });
  const payLine = n => `Or 4 payments of ${money(Math.round(n / 4 * 100) / 100)} with Afterpay`;

  const trap = (e, box) => {
    const f = $$('button, a[href], input', box).filter(x => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  /* ---------- shell ---------- */
  const page = document.body.dataset.page;
  const header = $('#hd');
  header.innerHTML = `
    <div class="hd-in">
      <button class="hd-menu" type="button" aria-expanded="false" aria-controls="menu"><span class="bars" aria-hidden="true"></span><span class="hd-ml">Menu</span></button>
      <a class="hd-logo" href="index.html" aria-label="Eight Day Week home"><img src="img/brand/script.png" width="640" height="150" alt=""><img class="w" src="img/brand/script-w.png" width="640" height="150" alt=""></a>
      <div class="hd-r"><a class="hd-acct" href="account.html" aria-label="Account"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="12" cy="8.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></a><button class="hd-bag" type="button" aria-controls="bag" aria-expanded="false" aria-label="Bag, 0 items">${ICON_BAG}<span class="n" aria-hidden="true">0</span></button></div>
    </div>`;

  const menu = document.createElement('div');
  menu.className = 'menu'; menu.id = 'menu'; menu.hidden = true;
  menu.innerHTML = `
    <div class="menu-scrim" data-mclose></div>
    <div class="menu-panel" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">
      <div class="menu-top"><img src="img/brand/script-w.png" width="640" height="150" alt="Eight Day Week"><button type="button" class="x" data-mclose aria-label="Close menu">${ICON_X}</button></div>
      <nav class="menu-main" aria-label="Shop">
        <a href="index.html">The Cap Cup</a>
        <a href="index.html#feed">On the feed</a>
        <a href="index.html#made">Made by hand</a>
        <a href="help.html">Help</a>
      </nav>
      <div class="menu-prod"><img src="img/p/cut-1-s.webp" alt="" width="640" height="629" loading="lazy"><span><b>${CUP.name}</b><small>Drop 01 · ${money(CUP.price)} AUD</small></span>${live ? '<button type="button" class="btn sm" data-madd>Add to bag</button>' : '<button type="button" class="btn sm" data-mnotify>Notify me</button>'}</div>
      <nav class="menu-sub" aria-label="Help">
        <a href="help.html#shipping">Shipping</a>
        <a href="help.html#returns">Returns</a>
        <a href="help.html#contact">Contact</a>
        <a href="https://www.instagram.com/eight_dayweek/" rel="noopener" target="_blank">Instagram @eight_dayweek</a>
      </nav>
    </div>`;
  document.body.append(menu);

  $('#ft').innerHTML = `
    <section class="list" id="list" aria-labelledby="list-h">
      <div>
        <h2 id="list-h">${live ? 'First word on the next drop' : 'Be first when Drop 01 opens'}</h2>
        <p class="list-s">${live ? 'Join the list for first word on the next drop.' : 'Early access is 12 hours only. Get the email the moment it opens.'}</p>
      </div>
      <form class="sub" novalidate>
        <label class="sr" for="sub-email">Email</label>
        <input id="sub-email" type="email" name="email" autocomplete="email" inputmode="email" placeholder="Email address" required maxlength="254">
        <button type="submit">Join</button>
        <p class="sub-msg" role="status" aria-live="polite"></p>
      </form>
    </section>
    <div class="ft-in">
      <img class="ft-mark" src="img/brand/edw.png" width="800" height="375" alt="">
      <nav aria-label="Footer">
        <a href="index.html">The Cap Cup</a>
        <a href="help.html#shipping">Shipping</a>
        <a href="help.html#returns">Returns</a>
        <a href="help.html#contact">Contact</a>
        <a href="https://www.instagram.com/eight_dayweek/" rel="noopener" target="_blank">Instagram</a>
      </nav>
      <p class="ft-small">Designed on the Sunshine Coast, Australia</p>
    </div>
    <div class="concept"><p>Concept by Jacob Gilliam for Eight Day Week. Not the live store. <a href="notes.html">What changed and why</a></p></div>`;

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
        <p class="bag-tot" hidden><span>Total</span><b></b></p>
        <p class="bag-made"></p>
        <button type="button" class="btn bag-go">Checkout</button>
        <p class="bag-note" role="status" aria-live="polite"></p>
      </div>
    </div>`;
  document.body.append(bag);

  header.classList.add('solid');

  const menuBtn = $('.hd-menu', header);
  const setMenu = open => {
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('on')); $('.menu-panel', menu).focus(); }
    else { menu.classList.remove('on'); setTimeout(() => { menu.hidden = true; }, reduced ? 0 : 280); }
    menuBtn.setAttribute('aria-expanded', open);
    document.documentElement.classList.toggle('lock', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => {
    if (e.target.closest('[data-madd]')) { setMenu(false); setTimeout(() => add(1), reduced ? 0 : 260); return; }
    if (e.target.closest('[data-mnotify]')) { setMenu(false); setTimeout(() => showPop(), reduced ? 0 : 260); return; }
    if (e.target.closest('[data-mclose]') || e.target.closest('a')) setMenu(false);
  });

  /* ---------- bag ---------- */
  let qty = 0;
  const stored = parseInt(get(localStorage, K.bag), 10);
  qty = live && stored > 0 ? Math.min(9, stored) : 0;
  const save = () => put(localStorage, K.bag, String(qty));
  let fresh = false, lastFocus = null;

  const pairHTML = () => `<div class="pair-l up"><img src="img/p/cut-2-s.webp" alt="" width="640" height="531"><div><b>Make it a pair</b><span>One to keep, one to give. Two cups ship free in Australia.</span></div><button type="button" class="btn sm" data-pair>Add · ${money(CUP.price)}</button></div>`;

  const renderBag = () => {
    const nb = $('.hd-bag', header);
    $('.n', nb).textContent = qty; nb.classList.toggle('has', qty > 0); nb.setAttribute('aria-label', `Bag, ${qty} item${qty === 1 ? '' : 's'}`);
    $('.bag-c', bag).textContent = qty ? `(${qty})` : '';
    const t = qty * CUP.price, left = FREE_SHIP - t;
    const rw = getReward(), freeShip = rw === 'ship';
    $('.ship-t', bag).innerHTML = freeShip ? `<b>Free shipping</b> is on us. ${PRIZES.ship.code} is applied.`
      : !qty ? `Free shipping in Australia over ${money(FREE_SHIP)}`
      : left > 0 ? `You're <b>${money(left)}</b> away from free shipping in Australia` : 'Your order ships <b>free</b> in Australia';
    $('.ship-bar i', bag).style.width = (freeShip ? 100 : Math.min(100, t / FREE_SHIP * 100)) + '%';
    const pct = rw === 'ten' ? 0.1 : rw === 'fifteen' ? 0.15 : 0, off = Math.round(t * pct * 100) / 100;
    $('.bag-disc', bag).hidden = !off; $('.bag-tot', bag).hidden = !off;
    if (off) { $('.bag-disc span', bag).textContent = `${PRIZES[rw].code} applied · ${PRIZES[rw].label}`; $('.bag-disc b', bag).textContent = `−${money(off)}`; $('.bag-tot b', bag).textContent = money(Math.round((t - off) * 100) / 100); }
    $('.bag-items', bag).innerHTML = qty ? `<li class="line${fresh ? ' fresh' : ''}">
        <a href="index.html"><img src="${img(1, 1)}" alt="" width="640" height="853"></a>
        <div><a class="line-n" href="index.html">${CUP.name}</a><span class="line-s">Navy, red and vintage cream${fresh ? '<span class="just">Just added</span>' : ''}</span>
          <div class="qty"><button type="button" data-q="-1" aria-label="One fewer cup">&minus;</button><span>${qty}</span><button type="button" data-q="1" aria-label="One more cup">+</button></div></div>
        <b>${money(t)}</b>
      </li>` : `<li class="empty"><p>Your bag is empty. Start with Drop 01.</p>
        <div class="line rec"><a href="index.html"><img src="${img(1, 1)}" alt="" width="640" height="853"></a>
          <div><a class="line-n" href="index.html">${CUP.name}</a><span class="line-s">Handmade, hand-painted · 190ml</span><b class="rec-p">${money(CUP.price)} AUD</b></div></div>
        ${live ? '<button type="button" class="btn rec-add" data-rec>Add to bag</button>' : '<button type="button" class="btn rec-add" data-notify-bag>Get early access</button>'}</li>`;
    $('.bag-sub b', bag).textContent = money(t);
    $('.bag-foot', bag).hidden = !qty;
    $('.bag-made', bag).textContent = `Handmade and hand-painted. Dispatched from Queensland by ${dispatchBy()}.`;
    $('.bag-up', bag).innerHTML = qty === 1 ? pairHTML() : '';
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
    setTimeout(() => { bag.hidden = true; fresh = false; renderBag(); $('.bag-note', bag).textContent = ''; }, reduced ? 0 : 280);
    if (lastFocus) lastFocus.focus();
  };
  const add = (n = 1, open = true) => {
    qty = Math.min(9, qty + n); fresh = true;
    save(); renderBag();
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
    if (q) { qty = Math.max(0, Math.min(9, qty + +q.dataset.q)); fresh = false; save(); renderBag(); return; }
    if (e.target.closest('[data-pair]')) { add(1, false); return; }
    if (e.target.closest('[data-rec]')) { add(1, false); return; }
    if (e.target.closest('[data-notify-bag]')) { closeBag(); setTimeout(() => showPop(), reduced ? 0 : 300); return; }
    if (e.target.closest('.bag-go')) checkout();
  });
  renderBag();

  /* ---------- buy controls (home block, product page, pinned bar) ---------- */
  $$('[data-buy]').forEach(box => {
    const btn = $('.add .btn', box);
    const n = () => +($('input[name="pack"]:checked', box) || { value: 1 }).value;
    const label = () => { btn.textContent = `Add to bag · ${money(n() * CUP.price)}`; };
    box.addEventListener('change', e => { if (e.target.name === 'pack') label(); });
    box.addEventListener('click', e => { if (e.target.closest('.add .btn')) add(n()); });
    label();
  });
  $$('.dispatch').forEach(x => { x.textContent = dispatchBy(); });
  $$('.pay').forEach(x => { x.textContent = payLine(CUP.price); });

  /* ---------- email forms ---------- */
  const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
  let startGame = () => {};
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

  /* ---------- turn it over ---------- */
  $$('.flip').forEach(f => f.addEventListener('click', () => {
    const on = f.classList.toggle('over');
    f.setAttribute('aria-pressed', on);
    $('.flip-tg span', f).textContent = on ? 'Turn it back' : 'Turn it over';
  }));

  /* ---------- reels ---------- */
  $$('[data-reels]').forEach(ul => {
    ul.innerHTML = REELS.map(r => `<li><a class="reel" href="https://www.instagram.com/p/${r.id}/" target="_blank" rel="noopener" aria-label="Watch on Instagram: @${HANDLE[r.by]}, ${esc(r.cap)}">
      <img src="media/reels/${r.id}.webp" alt="" width="540" height="960" loading="lazy" decoding="async">
      <video data-src="media/reels/${r.id}.mp4" muted playsinline loop preload="none" width="540" height="960" aria-hidden="true"></video>
      <span class="reel-ig">${ICON_IG}</span>
      <span class="reel-t"><b><i class="${r.by}"></i>@${HANDLE[r.by]}</b><span>${esc(r.cap)}</span></span></a></li>`).join('');
  });

  /* strip arrows */
  $$('[data-strip]').forEach(sec => {
    const track = $('.strip', sec), prev = $('.arr.prev', sec), next = $('.arr.next', sec);
    if (!prev) return;
    const step = () => { const s = track.children[0]; return s ? (s.getBoundingClientRect().width + 12) * Math.max(1, Math.floor(track.clientWidth / (s.getBoundingClientRect().width + 12))) : track.clientWidth; };
    const sync = () => { prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4; };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduced ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduced ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  });

  /* ---------- signup game ---------- */
  let popClose = null, showPop = () => {};
  let seen = !!(getReward() || get(sessionStorage, K.pop));
  if (page !== 'notes') {
    const pop = document.createElement('div');
    pop.className = 'pop'; pop.hidden = true;
    pop.innerHTML = `<div class="pop-scrim" data-pclose></div>
      <div class="pop-in" role="dialog" aria-modal="true" aria-labelledby="pop-h" tabindex="-1">
        <button type="button" class="x" data-pclose aria-label="Close">${ICON_X}</button>
        <img class="pop-logo" src="img/brand/script.png" alt="Eight Day Week" width="640" height="150">
        <div class="pop-body">
          <div class="pg" data-step="email" hidden>
            <h2 id="pop-h">${live ? 'First word on the next drop' : 'Don’t miss 6pm.'}</h2>
            ${live ? '' : '<div class="clock pop-clock" data-count aria-live="off"><p class="clock-lab" data-lab>Opens in</p><p><b data-d>0</b><span>Days</span></p><p><b data-h>00</b><span>Hrs</span></p><p><b data-m>00</b><span>Min</span></p><p><b data-s>00</b><span>Sec</span></p></div>'}
            <p class="pop-s">${live ? 'Drops are small and they go fast. The list hears first.' : '12 hours only, from 26 Dec at 6pm AEST. Get the email the moment it opens.'}</p>
            <form class="pf" data-f="email" novalidate><label class="sr" for="pg-email">Email</label>
              <input id="pg-email" type="email" autocomplete="email" inputmode="email" placeholder="Email address" required maxlength="254"><button type="submit">Count me in</button>
              <p class="pf-msg" role="alert"></p></form>
            <p class="pg-fine">Unsubscribe anytime.</p>
          </div>
          <div class="pg" data-step="sms" hidden>
            <h2>${live ? 'Get a text when the next drop opens' : 'Get a text at 6pm'}</h2>
            <p class="pop-s">${live ? 'One text when it opens. Nothing else.' : 'One text when early access opens. Nothing else.'}</p>
            <form class="pf" data-f="sms" novalidate><label class="sr" for="pg-tel">Mobile number</label>
              <input id="pg-tel" type="tel" autocomplete="tel-national" inputmode="tel" placeholder="0412 345 678" required maxlength="18"><button type="submit">Text me</button>
              <p class="pf-msg" role="alert"></p></form>
            <p class="pg-hint">Australian mobile, or international starting with +</p>
            <button type="button" class="pop-no" data-skip>No thanks, just the email</button>
            <p class="pg-fine">By signing up you agree to receive marketing texts from Eight Day Week at this number. Consent isn’t a condition of purchase. Message frequency varies. Reply STOP to opt out.</p>
          </div>
          <div class="pg" data-step="done" hidden>
            <h2 class="pg-code"></h2>
            <p class="pop-s pg-line"></p>
            <button type="button" class="btn pg-go" data-pclose>${live ? 'Start shopping' : 'See the cup'}</button>
          </div>
        </div>
        <img class="pop-cups" src="img/p/cut-1-s.webp" alt="" width="640" height="629">
      </div>`;
    document.body.append(pop);
    let shown = false, back = null, prize = null, preEmail = '';
    const step = k => { $$('.pg', pop).forEach(x => { x.hidden = x.dataset.step !== k; }); const f = $(`.pg[data-step="${k}"] input`, pop); if (f) f.focus(); };
    const close = () => {
      pop.classList.remove('on'); setTimeout(() => { pop.hidden = true; }, reduced ? 0 : 250);
      document.documentElement.classList.remove('lock'); popClose = null;
      put(sessionStorage, K.pop, '1');
      if (back) back.focus();
    };
    const reset = () => {
      prize = null;
      $$('.pg-c', pop).forEach(c => { c.classList.remove('flip', 'pick', 'turn'); c.disabled = false; $('.pg-face', c).textContent = ''; });
      $$('.pf', pop).forEach(f => { f.reset(); $('.pf-msg', f).textContent = ''; $('input', f).removeAttribute('aria-invalid'); });
      step('email');
    };
    const show = force => {
      if (!force && (shown || seen || !bag.hidden || !menu.hidden)) return;
      if (force) { if (!bag.hidden) closeBag(); if (!menu.hidden) setMenu(false); }
      reset();
      shown = true; back = document.activeElement; removeEventListener('scroll', check);
      pop.hidden = false; requestAnimationFrame(() => pop.classList.add('on'));
      document.documentElement.classList.add('lock'); $('.pop-in', pop).focus(); popClose = close;
    };
    /* Timing follows the page. Warm visitors head straight for the buy button, so nothing interrupts the
       hero or the buy section, and anyone with the cup in their bag never sees it. Live: it opens once
       someone has read past the buy section without adding the cup (the reels), when they move to leave
       (desktop), or after 45 seconds of reading past the hero. Before the drop the list is the goal, so it
       opens when they reach the buy section, or after 25 seconds past the hero. Never in the first 8 seconds. */
    const check = () => {};
    if (!seen) {
      const t0 = Date.now();
      const pastHero = () => { const h = $('.hero'); return !h || h.getBoundingClientRect().bottom < innerHeight * 0.4; };
      const fire = () => { if (!shown && !qty && Date.now() - t0 > 8000 && (live || Date.now() < Date.parse('2026-12-26T18:00:00+10:00'))) show(); };
      const spot = $(live ? '.feed' : '#buy');
      if (spot) new IntersectionObserver(([en]) => { if (en.isIntersecting) fire(); }, { threshold: 0.25 }).observe(spot);
      const dwell = live ? 45000 : 25000;
      const inView = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.75 && r.bottom > 0; };
      const tick = setInterval(() => {
        if (shown) return clearInterval(tick);
        if ((spot && inView(spot)) || (Date.now() - t0 > dwell && (pastHero() || !spot))) fire();
      }, 2000);
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && pastHero()) fire(); });
      }
    }
    showPop = () => { preEmail = ''; show(true); };
    startGame = em => {
      show(true); preEmail = em; step('sms');
    };
    const finish = () => {
      $('.pg-code', pop).textContent = "You're on the list.";
      $('.pg-line', pop).textContent = live ? "You'll hear first when the next drop opens." : "We'll email you the moment early access opens: 26 Dec, 6pm AEST.";
      const ls = $('.list-s'); if (ls) ls.textContent = "You're on the list. We'll email you when it opens.";
      step('done');
    };
    pop.addEventListener('click', e => {
      if (e.target.closest('[data-pclose]')) { const go = e.target.closest('.pg-go'); close(); if (go && !live && page !== 'pdp') location.href = 'index.html'; return; }
      if (e.target.closest('[data-skip]')) return finish();
      const c = e.target.closest('.pg-c');
      if (c && !prize) {
        prize = draw();
        const others = Object.keys(PRIZES).filter(k => k !== prize);
        const rest = [others[0], others[1], prize, others[0], others[1]].sort(() => Math.random() - 0.5);
        $$('.pg-c', pop).forEach(x => {
          const k = x === c ? prize : rest.shift();
          $('.pg-face', x).textContent = PRIZES[k].label;
          x.disabled = true; x.classList.toggle('pick', x === c);
        });
        const turn = x => { if (reduced) return x.classList.add('flip'); x.classList.add('turn'); setTimeout(() => { x.classList.add('flip'); x.classList.remove('turn'); }, 230); };
        turn(c);
        setTimeout(() => $$('.pg-c:not(.pick)', pop).forEach(turn), reduced ? 0 : 600);
        setTimeout(() => { $('.pg-won', pop).textContent = `You won ${PRIZES[prize].label.toLowerCase()}`; $('.pg-prize-l', pop).textContent = PRIZES[prize].label; step(preEmail ? 'sms' : 'email'); }, reduced ? 200 : 1400);
      }
    });
    $('#pg-tel', pop).addEventListener('input', e => {
      const v = e.target.value;
      if (v.trim().startsWith('+')) { e.target.value = '+' + v.replace(/[^\d ]/g, '').replace(/^ +/, '').slice(0, 17); return; }
      const d = v.replace(/\D/g, '').slice(0, 10);
      e.target.value = d.length > 7 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : d.length > 4 ? `${d.slice(0, 4)} ${d.slice(4)}` : d;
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
        const d = v.replace(/\D/g, '');
        const ok = v.startsWith('+') ? d.length >= 8 && d.length <= 15 : /^04\d{8}$/.test(d);
        if (!ok) return bad(v.startsWith('+') ? 'Check the country code and number, like +1 555 010 0142.' : 'Enter an Australian mobile starting with 04, or add your country code with +.');
        input.removeAttribute('aria-invalid'); msg.textContent = ''; finish();
      }
    });
    $$('[data-notify]').forEach(b => b.addEventListener('click', () => showPop()));
  }

  const intro = $('.intro');
  if (intro) {
    const end = () => intro.remove();
    intro.addEventListener('animationend', e => { if (e.target === intro) end(); });
    intro.addEventListener('click', () => intro.classList.add('out'));
  }

  /* Boxing Day pre-launch: 26 Dec, 6pm AEST (Queensland, UTC+10). A real date, so a real countdown. */
  const OPENS = Date.parse('2026-12-26T18:00:00+10:00'), CLOSES = Date.parse('2026-12-27T06:00:00+10:00');
  $$('[data-count]').forEach(box => {
    const tick = () => {
      const now = Date.now();
      if (now >= CLOSES) { box.innerHTML = '<p class="tk-open">Closed. Next up: the official launch</p>'; return; }
      const open = now >= OPENS, left = (open ? CLOSES : OPENS) - now;
      $('[data-lab]', box).textContent = open ? 'Early access closes in' : 'Early access opens in';
      const two = n => String(n).padStart(2, '0');
      $('[data-d]', box).textContent = Math.floor(left / 864e5);
      $('[data-h]', box).textContent = two(Math.floor(left / 36e5) % 24);
      $('[data-m]', box).textContent = two(Math.floor(left / 6e4) % 60);
      $('[data-s]', box).textContent = two(Math.floor(left / 1e3) % 60);
      setTimeout(tick, 1000 - (now % 1000));
    };
    tick();
  });

  /* ---------- product page ---------- */
  const gallery = (root, n) => {
    const track = $('.gal-track', root), num = $('.gal-cap span', root), prev = $('.gal-arr.prev', root), next = $('.gal-arr.next', root);
    const step = () => track.clientWidth;
    const sync = () => {
      const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      num.textContent = `${end ? n : Math.min(n, Math.round(track.scrollLeft / step()) + 1)} / ${n}`;
      prev.disabled = track.scrollLeft < 2; next.disabled = end;
    };
    const go = d => track.scrollBy({ left: d * step(), behavior: reduced ? 'auto' : 'smooth' });
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  };
  if (page === 'pdp') {
    const SHOTS = [['cut-1', 'Front, the cup upside down as a cap with raised EDW lettering', 1300, 1277], ['cut-2', 'The cup upright, red peak over the rim', 1300, 1079], ['cut-7', 'Side view with the sculpted peak', 1300, 977],
      ['cut-4', 'From above, red peak and the Eight Day Week script inside the rim', 1100, 1164], ['cut-8', 'Back view', 1200, 1160],
      ['life-pour', 'Milk poured into the cup for a flat white', 1000, 1250, 1]];
    const slides = SHOTS.map(([k, a, w, h, life], i) => `<li class="gal-s${life ? ' life' : ''}"><img src="img/p/${k}.webp" alt="${a}" width="${w}" height="${h}" ${i ? 'loading="lazy"' : ''} decoding="async"></li>`);
    const thumbs = SHOTS.map(([k], i) => `<li><button type="button" class="gal-t" data-t="${i}" aria-label="Photo ${i + 1}"${i ? '' : ' aria-current="true"'}><img src="img/p/${k}-s.webp" alt="" width="640" height="600" loading="lazy"></button></li>`);
    $('#gal').innerHTML = `<div class="gal" role="region" aria-roledescription="carousel" aria-label="EDW Cap Cup photos">
      <ul class="gal-track" tabindex="0">${slides.join('')}</ul>
      <button type="button" class="gal-arr prev" aria-label="Previous photo"></button>
      <button type="button" class="gal-arr next" aria-label="Next photo"></button>
      <p class="gal-cap"><span aria-hidden="true">1 / ${slides.length}</span></p></div>
      <ul class="gal-th">${thumbs.join('')}</ul>`;
    gallery($('#gal .gal'), slides.length);
    const track = $('#gal .gal-track');
    $('#gal .gal-th').addEventListener('click', e => {
      const t = e.target.closest('[data-t]'); if (!t) return;
      track.scrollTo({ left: track.children[+t.dataset.t].offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
    });
    track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      $$('#gal .gal-t').forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }, { passive: true });

    const shown = live ? $('.info .add') : $('.info .notify');
    if (shown) {
      const bar = document.createElement('div');
      bar.className = 'sticky';
      bar.innerHTML = `<img src="${img(1, 1)}" alt="" width="640" height="853"><div class="st-n"><b>${CUP.name}</b><span>${money(CUP.price)} AUD</span></div>
        ${live ? '<button type="button" class="btn st-go">Add to bag</button>' : '<button type="button" class="btn st-go" data-notify>Notify me</button>'}`;
      document.body.append(bar);
      $('.st-go', bar).addEventListener('click', () => { if (live) add(1); else showPop(); });
      const seen = new Map();
      const io = new IntersectionObserver(ens => {
        ens.forEach(en => seen.set(en.target, en.isIntersecting));
        const past = ![...seen.values()].some(Boolean);
        bar.classList.toggle('on', past); document.body.classList.toggle('has-sticky', past);
      });
      [shown, $('.hero')].forEach(el => { if (el) io.observe(el); });
    }
  }

  /* ---------- account (concept: Shopify customer accounts take over here) ---------- */
  const acct = $('#acct');
  if (acct) {
    const msg = $('.acct-msg', acct), input = $('#acct-email', acct);
    acct.addEventListener('submit', e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!EMAIL.test(v)) { input.setAttribute('aria-invalid', 'true'); msg.textContent = 'Add the email you ordered with, like you@example.com.'; input.focus(); return; }
      input.removeAttribute('aria-invalid');
      msg.textContent = 'This is where Shopify sends a sign-in code. The concept stops here.';
    });
    $('[data-shop]', acct).addEventListener('click', () => { msg.textContent = 'This is where Shop signs you in. The concept stops here.'; });
  }

  /* ---------- keyboard ---------- */
  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (popClose) popClose();
      else if (!bag.hidden) closeBag();
      else if (!menu.hidden) { setMenu(false); menuBtn.focus(); }
    }
    if (e.key === 'Tab') {
      if (popClose) trap(e, $('.pop-in'));
      else if (!bag.hidden) trap(e, $('.bag-panel', bag));
      else if (!menu.hidden) trap(e, $('.menu-panel', menu));
    }
  });

  /* ---------- demo panel (concept only) ---------- */
  if (page !== 'notes') {
    const demo = document.createElement('div');
    demo.className = 'demo';
    demo.innerHTML = `<button type="button" class="demo-tg" aria-expanded="false">Demo</button>
      <div class="demo-p" hidden>
        <p class="demo-h">${live ? 'Showing: drop day' : 'Showing: before the drop'}</p>
        <button type="button" class="demo-mode" data-demo="mode">${live ? 'See it before the drop' : 'See it on drop day'}</button>
        <button type="button" data-demo="pop">Play the signup game</button>
        ${live ? '<button type="button" data-demo="bag">Open the bag with a cup in it</button>' : ''}
        <a href="emails/index.html">See the drop emails</a>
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
      if (k === 'mode') { put(localStorage, K.mode, live ? 'pre' : 'live'); drop(sessionStorage, K.pop); location.reload(); }
      if (k === 'pop') showPop();
      if (k === 'bag') { if (!qty) add(1); else openBag(); }
      if (k === 'reset') { Object.values(K).forEach(x => drop(localStorage, x)); drop(sessionStorage, K.pop); location.reload(); }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) set(false); });
  }

  /* ---------- swipe hint: a progress bar under every sideways scroller ---------- */
  $$('.strip, .made-row').forEach(el => {
    const bar = document.createElement('div');
    bar.className = 'sbar'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
    el.after(bar);
    const i = $('i', bar);
    const sync = () => {
      const over = el.scrollWidth - el.clientWidth;
      bar.hidden = over < 4;
      if (over < 4) return;
      const w = el.clientWidth / el.scrollWidth;
      i.style.width = (w * 100) + '%';
      i.style.transform = `translateX(${(el.scrollLeft / over) * (1 / w - 1) * 100}%)`;
    };
    el.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync(); setTimeout(sync, 800);
  });

  /* ---------- looping videos: load and play only on screen ---------- */
  const vids = $$('video[data-src]');
  if (vids.length) {
    const load = v => { if (v.src) return; const m = matchMedia('(max-width: 760px)').matches; if (m && v.dataset.posterM) v.poster = v.dataset.posterM; v.preload = 'auto'; v.src = (m && v.dataset.srcM) || v.dataset.src; };
    const near = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { load(en.target); near.unobserve(en.target); } }), { rootMargin: '900px 900px' });
    const io = new IntersectionObserver(es => es.forEach(en => {
      const v = en.target;
      v.dataset.on = en.isIntersecting ? '1' : '';
      if (en.isIntersecting && !reduced) { load(v); v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: '50px' });
    vids.forEach(v => { v.muted = true; v.setAttribute('muted', ''); v.addEventListener('canplay', () => { if (v.dataset.on && !reduced) v.play().catch(() => {}); }); near.observe(v); io.observe(v); });
  }
})();
