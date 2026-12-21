/* Ruak concept: sign-up popups. Three variants share one two-step flow:
   step 1 earns the email, step 2 asks for the phone with its own reward, step 3 hands over the code.
   Variant is picked in the demo dock (or ?popup=offer|scratch|plinko). */
(() => {
  "use strict";

  const params = new URLSearchParams(location.search);
  if (params.get("demo") === "0" || params.get("popup") === "off") return;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const validEmail = (v) => /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i.test(v);
  const digits = (v) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const VARIANTS = { offer: "Standard offer", scratch: "Scratch to reveal", plinko: "Plinko drop" };
  let variant = VARIANTS[params.get("popup")] ? params.get("popup") : store.get("ruak-popup", "scratch");
  if (!VARIANTS[variant]) variant = "scratch";

  // Every outcome is a win. Free shipping is the common one so the premium price holds.
  const PRIZES = {
    ship: { label: "Free shipping", line: "Free shipping on your first order.", code: "FIRSTWORD" },
    ten: { label: "10% off", line: "10% off your first order.", code: "RUAK10" },
    fifteen: { label: "15% off", line: "15% off your first order.", code: "RUAK15" }
  };
  const SLOTS = ["ship", "ten", "ship", "fifteen", "ship", "ten", "ship"];
  const drawPrize = () => { const r = Math.random(); return r < 0.6 ? "ship" : r < 0.95 ? "ten" : "fifteen"; };

  let prize = null, lastFocus = null, phase = 1;

  /* ---------- Markup ---------- */
  const root = document.createElement("div");
  root.className = "pop-root";
  root.innerHTML = `
    <div class="pop-scrim" data-close></div>
    <div class="pop" role="dialog" aria-modal="true" aria-labelledby="popTitle" tabindex="-1">
      <button class="pop-x" type="button" aria-label="Close" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="pop-media"><img alt="" width="700" height="933"></div>
      <div class="pop-body" id="popBody"></div>
    </div>`;
  const tab = document.createElement("button");
  tab.className = "pop-tab";
  tab.type = "button";
  tab.hidden = true;
  document.body.append(root, tab);
  const pop = root.querySelector(".pop"), body = root.querySelector("#popBody"), media = root.querySelector(".pop-media img");

  const IMAGES = { offer: "img/bg-1-sm.webp", scratch: "img/bo-5-sm.webp", plinko: "img/tb-1-sm.webp" };

  const legalEmail = `<p class="pop-fine">Unsubscribe anytime. See our <a href="help.html#contact">privacy policy</a>.</p>`;
  const legalSms = `<p class="pop-fine">By signing up, you agree to receive recurring automated marketing texts from Ruak at this number. Consent is not a condition of purchase. Msg and data rates may apply. Msg frequency varies. Reply STOP to cancel, HELP for help. See our <a href="help.html#contact">terms and privacy policy</a>.</p>`;

  const emailForm = (btn) => `
    <form class="pop-form" id="popEmailForm" novalidate>
      <label class="sr-only" for="popEmail">Email address</label>
      <input id="popEmail" type="email" inputmode="email" autocomplete="email" placeholder="you@email.com" maxlength="254" aria-describedby="popEmailMsg">
      <button class="btn" type="submit">${btn}</button>
      <p class="form-msg err" id="popEmailMsg" role="status" aria-live="polite"></p>
    </form>${legalEmail}
    <button class="pop-skip" type="button" data-close>No thanks</button>`;

  /* ---------- Step 1 per variant ---------- */
  const step1 = {
    offer() {
      prize = "ship";
      body.innerHTML = `
        <p class="eyebrow">First word</p>
        <h2 id="popTitle">Free shipping on your first order.</h2>
        <p class="pop-lede">Plus first word when new colors and restocks drop.</p>
        ${emailForm("Unlock free shipping")}`;
      bindEmail();
    },
    scratch() {
      prize = drawPrize();
      body.innerHTML = `
        <p class="eyebrow">Members only</p>
        <h2 id="popTitle">Scratch to reveal your offer.</h2>
        <p class="pop-lede">Every card wins something for your first order.</p>
        <div class="scratch">
          <div class="scratch-prize" aria-hidden="true"><small>You got</small><b>${PRIZES[prize].label}</b></div>
          <canvas width="560" height="220" aria-label="Scratch card. Drag across it to reveal your offer."></canvas>
        </div>
        <button class="pop-reveal" type="button">Reveal without scratching</button>
        <div class="pop-after" hidden>
          <p class="pop-won" role="status">You got <b>${PRIZES[prize].label}</b>. Where should we send it?</p>
          ${emailForm("Claim my offer")}
        </div>`;
      bindScratch();
      bindEmail();
    },
    plinko() {
      prize = null;
      body.innerHTML = `
        <p class="eyebrow">Members only</p>
        <h2 id="popTitle">Drop the chip. Every slot wins.</h2>
        <p class="pop-lede">Free shipping, 10% or 15% off your first order.</p>
        <div class="plinko"><canvas width="560" height="420" aria-hidden="true"></canvas></div>
        <button class="btn pop-drop" type="button">Drop the chip</button>
        <div class="pop-after" hidden>
          <p class="pop-won" role="status"></p>
          ${emailForm("Claim my offer")}
        </div>`;
      bindPlinko();
      bindEmail();
    }
  };

  /* ---------- Step 2: phone, with its own reward ---------- */
  const step2 = () => {
    phase = 2;
    body.innerHTML = `
      <p class="eyebrow">One more thing</p>
      <h2 id="popTitle">Get the next drop an hour early.</h2>
      <p class="pop-lede">Text subscribers get the link before anyone else. Drops sell through fast.</p>
      <form class="pop-form" id="popSmsForm" novalidate>
        <label class="sr-only" for="popPhone">Mobile number</label>
        <input id="popPhone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(615) 555-0123" maxlength="16" aria-describedby="popSmsMsg">
        <button class="btn" type="submit">Text me first</button>
        <p class="form-msg err" id="popSmsMsg" role="status" aria-live="polite"></p>
      </form>
      ${legalSms}
      <button class="pop-skip" type="button" id="popSkipSms">No thanks, email only</button>`;
    const input = body.querySelector("#popPhone"), msg = body.querySelector("#popSmsMsg");
    input.addEventListener("input", () => {
      const d = digits(input.value).slice(0, 10);
      input.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
      input.removeAttribute("aria-invalid"); msg.textContent = "";
    });
    body.querySelector("#popSmsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (digits(input.value).length !== 10) {
        input.setAttribute("aria-invalid", "true");
        msg.textContent = "Enter a 10 digit US mobile number, like (615) 555-0123.";
        input.focus();
        return;
      }
      step3(true);
    });
    body.querySelector("#popSkipSms").addEventListener("click", () => step3(false));
    input.focus();
  };

  /* ---------- Step 3: the code ---------- */
  const step3 = (sms) => {
    phase = 3;
    store.set("ruak-popup-done", true);
    const p = PRIZES[prize || "ship"];
    body.innerHTML = `
      <p class="eyebrow">You're in</p>
      <h2 id="popTitle">${p.line}</h2>
      <p class="pop-lede">${sms ? "Check your texts for the early link when the next drop goes live." : "Watch your inbox for first word on the next drop."}</p>
      <div class="pop-code"><span>Use code</span><b>${p.code}</b><button type="button" class="pop-copy">Copy</button></div>
      <p class="pop-fine">Applies automatically at checkout. One per customer.</p>
      <a class="btn" href="shop.html">Start shopping</a>`;
    body.querySelector(".pop-copy").addEventListener("click", (e) => {
      const b = e.currentTarget;
      (navigator.clipboard ? navigator.clipboard.writeText(p.code) : Promise.reject()).then(() => { b.textContent = "Copied"; }, () => { b.textContent = p.code; });
    });
    body.querySelector("a.btn").focus();
    tab.hidden = true;
  };

  /* ---------- Shared email step ---------- */
  function bindEmail() {
    const form = body.querySelector("#popEmailForm");
    if (!form) return;
    const input = form.querySelector("input"), msg = form.querySelector(".form-msg");
    input.addEventListener("input", () => { input.removeAttribute("aria-invalid"); msg.textContent = ""; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validEmail(input.value.trim())) {
        input.setAttribute("aria-invalid", "true");
        msg.textContent = "Check the email for a typo, like a missing dot or @.";
        input.focus();
        return;
      }
      step2();
    });
  }

  const showAfter = () => {
    const after = body.querySelector(".pop-after");
    if (!after || !after.hidden) return;
    after.hidden = false;
    const r = body.querySelector(".pop-reveal, .pop-drop");
    if (r) r.hidden = true;
    after.querySelector("input").focus({ preventScroll: true });
    after.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  };

  /* ---------- Scratch card ---------- */
  function bindScratch() {
    const cv = body.querySelector(".scratch canvas"), ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.fillStyle = "#121211"; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) { ctx.fillStyle = `rgba(247,246,242,${Math.random() * 0.06})`; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
    ctx.strokeStyle = "rgba(247,246,242,.35)"; ctx.lineWidth = 3; ctx.beginPath();
    for (let x = 0; x <= W; x += 6) ctx.lineTo(x, H / 2 + Math.sin(x / 34) * 22);
    ctx.stroke();
    ctx.fillStyle = "#f7f6f2"; ctx.font = "600 26px Barlow, Helvetica, Arial, sans-serif"; ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", W / 2, H / 2 + 9);
    ctx.globalCompositeOperation = "destination-out";

    let down = false, last = null, done = false, moves = 0;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    const scratchAt = (pt) => {
      ctx.strokeStyle = "#000"; ctx.lineWidth = 46; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo((last || pt).x, (last || pt).y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
      last = pt;
      if (++moves % 8 === 0) check();
    };
    const check = () => {
      if (done) return;
      const data = ctx.getImageData(0, 0, W, H).data;
      let clear = 0;
      for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++;
      if (clear / (data.length / 64) > 0.35) reveal();
    };
    const reveal = () => {
      if (done) return;
      done = true;
      cv.classList.add("gone");
      showAfter();
    };
    cv.addEventListener("pointerdown", (e) => { down = true; last = null; cv.setPointerCapture(e.pointerId); scratchAt(pos(e)); });
    cv.addEventListener("pointermove", (e) => { if (down) scratchAt(pos(e)); });
    cv.addEventListener("pointerup", () => { down = false; check(); });
    cv.addEventListener("pointercancel", () => { down = false; });
    body.querySelector(".pop-reveal").addEventListener("click", reveal);
  }

  /* ---------- Plinko ---------- */
  function bindPlinko() {
    const cv = body.querySelector(".plinko canvas"), ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height, n = SLOTS.length, slotW = W / n, slotTop = H - 70;
    const pegs = [];
    for (let r = 0; r < 7; r++) {
      const count = r % 2 ? n - 1 : n;
      const off = r % 2 ? slotW : slotW / 2;
      for (let c = 0; c < count; c++) pegs.push({ x: off + c * slotW, y: 60 + r * 44 });
    }
    const drawBoard = (ball, hit) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#121211"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(247,246,242,.75)";
      pegs.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill(); });
      SLOTS.forEach((k, i) => {
        const x = i * slotW;
        ctx.fillStyle = hit === i ? "#f7f6f2" : (k === "fifteen" ? "#3b3a36" : "#24231f");
        ctx.fillRect(x + 3, slotTop, slotW - 6, 66);
        ctx.fillStyle = hit === i ? "#121211" : "#f7f6f2";
        ctx.font = "600 15px Barlow, Helvetica, Arial, sans-serif"; ctx.textAlign = "center";
        const [a, b] = k === "ship" ? ["FREE", "SHIP"] : [k === "ten" ? "10%" : "15%", "OFF"];
        ctx.fillText(a, x + slotW / 2, slotTop + 28); ctx.fillText(b, x + slotW / 2, slotTop + 48);
      });
      if (ball) { ctx.fillStyle = "#e0a100"; ctx.beginPath(); ctx.arc(ball.x, ball.y, 11, 0, Math.PI * 2); ctx.fill(); }
    };
    drawBoard();
    const land = (i) => {
      prize = SLOTS[i];
      drawBoard(null, i);
      body.querySelector(".pop-won").innerHTML = `You got <b>${PRIZES[prize].label}</b>. Where should we send it?`;
      showAfter();
    };
    body.querySelector(".pop-drop").addEventListener("click", (e) => {
      e.currentTarget.disabled = true;
      if (reduceMotion) { land(Math.floor(Math.random() * n)); return; }
      const ball = { x: W / 2 + (Math.random() - 0.5) * 40, y: 14, vx: (Math.random() - 0.5) * 1.2, vy: 0 };
      const stepFrame = () => {
        ball.vy += 0.32; ball.x += ball.vx; ball.y += ball.vy;
        for (const p of pegs) {
          const dx = ball.x - p.x, dy = ball.y - p.y, d = Math.hypot(dx, dy);
          if (d < 16 && d > 0) {
            const nx = dx / d, ny = dy / d, dot = ball.vx * nx + ball.vy * ny;
            ball.vx -= 1.6 * dot * nx; ball.vy -= 1.6 * dot * ny;
            ball.vx += (Math.random() - 0.5) * 0.9; ball.vx *= 0.8; ball.vy *= 0.55;
            ball.x = p.x + nx * 16; ball.y = p.y + ny * 16;
          }
        }
        if (ball.x < 11) { ball.x = 11; ball.vx = Math.abs(ball.vx); }
        if (ball.x > W - 11) { ball.x = W - 11; ball.vx = -Math.abs(ball.vx); }
        if (ball.y >= slotTop + 20) { land(Math.min(n - 1, Math.max(0, Math.floor(ball.x / slotW)))); return; }
        drawBoard(ball);
        requestAnimationFrame(stepFrame);
      };
      requestAnimationFrame(stepFrame);
    });
  }

  /* ---------- Open, close, focus ---------- */
  const open = () => {
    if (root.classList.contains("open")) return;
    lastFocus = document.activeElement;
    phase = 1;
    root.dataset.variant = variant;
    media.src = IMAGES[variant];
    step1[variant]();
    root.classList.add("open");
    document.documentElement.classList.add("pop-open");
    tab.hidden = true;
    pop.focus();
  };
  const close = () => {
    if (!root.classList.contains("open")) return;
    root.classList.remove("open");
    document.documentElement.classList.remove("pop-open");
    store.set("ruak-popup-dismissed", Date.now());
    if (!store.get("ruak-popup-done", false)) {
      tab.textContent = variant === "offer" ? "Free shipping, first order" : "Unlock your offer";
      tab.hidden = false;
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  root.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
  tab.addEventListener("click", open);
  document.addEventListener("keydown", (e) => {
    if (!root.classList.contains("open")) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      const f = [...pop.querySelectorAll('button:not([disabled]):not([hidden]), a[href], input, [tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- Trigger: 8 seconds or 35% scroll, never on load, not again for a week ---------- */
  const forced = !!params.get("popup");
  const dismissed = store.get("ruak-popup-dismissed", 0);
  const eligible = forced || (!store.get("ruak-popup-done", false) && Date.now() - dismissed > 7 * 864e5);
  if (forced) setTimeout(open, 400);
  else if (eligible) {
    let fired = false;
    const fire = () => { if (fired) return; fired = true; removeEventListener("scroll", onScroll); open(); };
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h > 0 && scrollY / h > 0.35) fire();
    };
    setTimeout(fire, 8000);
    addEventListener("scroll", onScroll, { passive: true });
  } else if (!store.get("ruak-popup-done", false)) {
    tab.textContent = variant === "offer" ? "Free shipping, first order" : "Unlock your offer";
    tab.hidden = false;
  }

  /* ---------- Demo dock controls ---------- */
  const panel = document.getElementById("dockPanel");
  if (panel) {
    const sec = document.createElement("div");
    sec.innerHTML = `<h4>Sign-up popup</h4><p>Pick a variant, then show it. Each one asks for email, then phone.</p>
      <div class="dock-pop">${Object.entries(VARIANTS).map(([k, l]) => `<label><input type="radio" name="popVariant" value="${k}" ${k === variant ? "checked" : ""}> ${l}</label>`).join("")}</div>
      <button type="button" class="dock-pop-show">Show popup</button><hr>`;
    panel.insertBefore(sec, panel.firstChild);
    sec.addEventListener("change", (e) => { variant = e.target.value; store.set("ruak-popup", variant); });
    sec.querySelector(".dock-pop-show").addEventListener("click", () => { store.set("ruak-popup-done", false); close(); open(); });
  }
})();
