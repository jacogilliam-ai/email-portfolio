/* Ruak concept: sign-up popups. Three variants share one two-step flow:
   step 1 earns the email, step 2 asks for the phone with its own reward, step 3 hands over the code.
   Every step uses the same frame (heading, stage, actions pinned to the bottom) so the input and
   button never move. Variant is picked in the demo dock (or ?popup=offer|scratch|plinko). */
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

  const VARIANTS = { scratch: "Scratch to reveal", plinko: "Plinko drop", offer: "Standard offer" };
  let variant = VARIANTS[params.get("popup")] ? params.get("popup") : store.get("ruak-popup", "scratch");
  if (!VARIANTS[variant]) variant = "scratch";

  // Every outcome is a win. Free shipping is the common one so the premium price holds.
  const PRIZES = {
    ship: { label: "Free shipping", line: "Free shipping on your first order.", code: "RUAK" },
    ten: { label: "10% off", line: "10% off your first order.", code: "RUAK10" },
    fifteen: { label: "15% off", line: "15% off your first order.", code: "RUAK15" }
  };
  // Plinko lands near the middle most often, so the common prize sits there and 15% sits on the edges.
  const SLOTS = ["fifteen", "ten", "ship", "ship", "ship", "ten", "fifteen"];
  const drawPrize = () => { const r = Math.random(); return r < 0.6 ? "ship" : r < 0.95 ? "ten" : "fifteen"; };

  const FINE_EMAIL = `Unsubscribe anytime. See our <a href="help.html#contact">privacy policy</a>.`;
  const FINE_SMS = `By signing up, you agree to receive recurring automated marketing texts from Ruak at this number. Consent is not a condition of purchase. Msg and data rates may apply. Msg frequency varies. Reply STOP to cancel, HELP for help. See our <a href="help.html#contact">terms and privacy policy</a>.`;
  const IMAGES = { offer: "img/bg-1-sm.webp", scratch: "img/bo-5-sm.webp", plinko: "img/tb-1-sm.webp" };

  let prize = null, lastFocus = null, onPrimary = null;

  /* ---------- Frame: heading, stage, actions. Only the contents change. ---------- */
  const root = document.createElement("div");
  root.className = "pop-root";
  root.innerHTML = `
    <div class="pop-scrim" data-close></div>
    <div class="pop" role="dialog" aria-modal="true" aria-labelledby="popTitle" tabindex="-1">
      <button class="pop-x" type="button" aria-label="Close" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="pop-media"><img alt="" width="700" height="933"></div>
      <div class="pop-body">
        <div class="pop-head">
          <p class="eyebrow" id="popEyebrow"></p>
          <h2 id="popTitle"></h2>
          <p class="pop-lede" id="popLede"></p>
        </div>
        <div class="pop-stage" id="popStage"></div>
        <form class="pop-actions" id="popForm" novalidate>
          <div class="pop-field" id="popField"></div>
          <button class="btn pop-primary" id="popPrimary" type="submit"></button>
          <p class="pop-msg" id="popMsg" role="status" aria-live="polite"></p>
          <button class="pop-skip" id="popSkip" type="button"></button>
          <p class="pop-fine" id="popFine"></p>
        </form>
      </div>
    </div>`;
  const tab = document.createElement("button");
  tab.className = "pop-tab";
  tab.type = "button";
  tab.hidden = true;
  document.body.append(root, tab);
  const $ = (id) => root.querySelector("#" + id);
  const pop = root.querySelector(".pop"), stage = $("popStage"), media = root.querySelector(".pop-media img");

  const head = (eyebrow, title, lede) => { $("popEyebrow").textContent = eyebrow; $("popTitle").textContent = title; $("popLede").textContent = lede; };

  // field: "email" | "phone" | a line of plain text. skip: label, or null (its space is kept so nothing moves).
  const actions = ({ field, primary, fine, skip, onSkip, submit }) => {
    const f = $("popField");
    if (field === "email") f.innerHTML = `<label class="sr-only" for="popInput">Email address</label><input id="popInput" type="email" inputmode="email" autocomplete="email" placeholder="you@email.com" maxlength="254">`;
    else if (field === "phone") f.innerHTML = `<label class="sr-only" for="popInput">Mobile number</label><input id="popInput" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(615) 555-0123" maxlength="16">`;
    else f.innerHTML = `<p class="pop-hint">${field}</p>`;
    const btn = $("popPrimary");
    btn.textContent = primary;
    btn.disabled = false;
    $("popMsg").textContent = "";
    $("popFine").innerHTML = fine || "";
    const sk = $("popSkip");
    sk.textContent = skip || "";
    sk.style.visibility = skip ? "visible" : "hidden";
    sk.onclick = onSkip || close;
    onPrimary = submit;
    const input = $("popInput");
    if (input) {
      input.setAttribute("aria-describedby", "popMsg");
      input.addEventListener("input", () => {
        input.removeAttribute("aria-invalid"); $("popMsg").textContent = "";
        if (field === "phone") {
          const d = digits(input.value).slice(0, 10);
          input.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
        }
      });
    }
  };
  const fail = (text) => {
    const input = $("popInput");
    if (input) { input.setAttribute("aria-invalid", "true"); input.focus(); }
    $("popMsg").textContent = text;
  };
  $("popForm").addEventListener("submit", (e) => { e.preventDefault(); if (onPrimary) onPrimary(); });

  const card = (small, big, note) => `<div class="pop-card"><small>${small}</small><b>${big}</b>${note ? `<span>${note}</span>` : ""}</div>`;

  /* ---------- Shared steps ---------- */
  const askEmail = (label = "Claim my offer") => actions({
    field: "email", primary: label, fine: FINE_EMAIL, skip: "No thanks",
    submit: () => validEmail($("popInput").value.trim()) ? askPhone() : fail("Check the email for a typo, like a missing dot or @.")
  });

  const askPhone = () => {
    const p = PRIZES[prize || "ship"];
    head("One more thing", "Get the next drop an hour early.", "Text subscribers get the link before anyone else. Drops sell through fast.");
    stage.innerHTML = card("Text subscribers get", "1 hour early", `Your ${p.label.toLowerCase()} is saved either way.`);
    actions({
      field: "phone", primary: "Text me first", fine: FINE_SMS, skip: "No thanks, email only", onSkip: () => done(false),
      submit: () => digits($("popInput").value).length === 10 ? done(true) : fail("Enter a 10 digit US mobile number, like (615) 555-0123.")
    });
    $("popInput").focus();
  };

  const done = (sms) => {
    store.set("ruak-popup-done", true);
    const p = PRIZES[prize || "ship"];
    head("You're in", p.line, sms ? "Check your texts for the early link when the next drop goes live." : "Watch your inbox for first word on the next drop.");
    stage.innerHTML = `<div class="pop-card code"><small>Use code</small><b>${p.code}</b><button type="button" class="pop-copy">Copy code</button></div>`;
    stage.querySelector(".pop-copy").addEventListener("click", (e) => {
      const b = e.currentTarget;
      (navigator.clipboard ? navigator.clipboard.writeText(p.code) : Promise.reject()).then(() => { b.textContent = "Copied"; }, () => { b.textContent = p.code; });
    });
    actions({ field: "Applies automatically at checkout.", primary: "Start shopping", fine: "One per customer.", skip: null, submit: () => { location.href = "shop.html"; } });
    $("popPrimary").focus();
    tab.hidden = true;
  };

  /* ---------- Step 1 per variant ---------- */
  const step1 = {
    offer() {
      prize = "ship";
      head("First word", "Free shipping on your first order.", "Plus first word when new colors and restocks drop.");
      stage.innerHTML = card("Your first order ships", "Free", "On anything in the shop.");
      askEmail("Unlock free shipping");
    },
    scratch() {
      prize = drawPrize();
      head("Members only", "Scratch to reveal your offer.", "Every card wins something for your first order.");
      stage.innerHTML = `<div class="scratch">${card("You got", PRIZES[prize].label, "On your first order.")}<canvas aria-label="Scratch card. Drag across it to reveal your offer."></canvas></div>`;
      const reveal = bindScratch();
      actions({ field: "Scratch the card, or tap the button.", primary: "Reveal my offer", fine: "One card per visitor.", skip: "No thanks", submit: reveal });
    },
    plinko() {
      prize = null;
      head("Members only", "Drop the chip. Every slot wins.", "Free shipping, 10% or 15% off your first order.");
      stage.innerHTML = `<div class="plinko"><canvas aria-hidden="true"></canvas></div>`;
      const drop = bindPlinko();
      actions({ field: "Every slot is a win.", primary: "Drop the chip", fine: "One drop per visitor.", skip: "No thanks", submit: drop });
    }
  };

  const won = () => {
    $("popLede").innerHTML = `You got <b>${PRIZES[prize].label}</b>. Where should we send it?`;
    askEmail();
    $("popInput").focus({ preventScroll: true });
  };

  /* ---------- Scratch card ---------- */
  function bindScratch() {
    const cv = stage.querySelector("canvas"), ctx = cv.getContext("2d");
    const box = stage.querySelector(".scratch").getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = cv.width = Math.max(1, Math.round(box.width * dpr)), H = cv.height = Math.max(1, Math.round(box.height * dpr));
    ctx.fillStyle = "#121211"; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < W * H / 260; i++) { ctx.fillStyle = `rgba(247,246,242,${Math.random() * 0.06})`; ctx.fillRect(Math.random() * W, Math.random() * H, 2 * dpr, 2 * dpr); }
    ctx.strokeStyle = "rgba(247,246,242,.35)"; ctx.lineWidth = 3 * dpr; ctx.beginPath();
    for (let x = 0; x <= W; x += 6) ctx.lineTo(x, H / 2 + Math.sin(x / (34 * dpr)) * 22 * dpr);
    ctx.stroke();
    ctx.fillStyle = "#f7f6f2"; ctx.font = `600 ${15 * dpr}px Barlow, Helvetica, Arial, sans-serif`; ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", W / 2, H / 2 + 5 * dpr);
    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "#000"; ctx.lineCap = "round"; ctx.lineWidth = 36 * dpr;

    let down = false, last = null, isDone = false, moves = 0;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    const check = () => {
      const data = ctx.getImageData(0, 0, W, H).data;
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
      if (clear / total > 0.35) reveal();
    };
    const scratchAt = (pt) => {
      ctx.beginPath(); ctx.moveTo((last || pt).x, (last || pt).y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
      last = pt;
      if (++moves % 8 === 0) check();
    };
    function reveal() {
      if (isDone) return;
      isDone = true;
      cv.classList.add("gone");
      won();
    }
    cv.addEventListener("pointerdown", (e) => { if (isDone) return; down = true; last = null; cv.setPointerCapture(e.pointerId); scratchAt(pos(e)); });
    cv.addEventListener("pointermove", (e) => { if (down && !isDone) scratchAt(pos(e)); });
    cv.addEventListener("pointerup", () => { down = false; if (!isDone) check(); });
    cv.addEventListener("pointercancel", () => { down = false; });
    return reveal;
  }

  /* ---------- Plinko ---------- */
  function bindPlinko() {
    const cv = stage.querySelector("canvas"), ctx = cv.getContext("2d");
    const box = stage.querySelector(".plinko").getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = cv.width = Math.max(1, Math.round(box.width * dpr)), H = cv.height = Math.max(1, Math.round(box.height * dpr));
    const s = W / 560, n = SLOTS.length, slotW = W / n, slotH = Math.min(62 * s, H * 0.22), slotTop = H - slotH;
    const pegR = 4.5 * s, ballR = 10 * s, rows = 7, top = 34 * s, gap = (slotTop - top - 24 * s) / (rows - 1);
    const pegs = [];
    for (let r = 0; r < rows; r++) {
      const count = r % 2 ? n - 1 : n, off = r % 2 ? slotW : slotW / 2;
      for (let c = 0; c < count; c++) pegs.push({ x: off + c * slotW, y: top + r * gap });
    }
    const draw = (ball, hit) => {
      ctx.fillStyle = "#121211"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(247,246,242,.75)";
      pegs.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, pegR, 0, Math.PI * 2); ctx.fill(); });
      ctx.textAlign = "center"; ctx.font = `600 ${15 * s}px Barlow, Helvetica, Arial, sans-serif`;
      SLOTS.forEach((k, i) => {
        const x = i * slotW;
        ctx.fillStyle = hit === i ? "#f7f6f2" : (k === "fifteen" ? "#3b3a36" : "#24231f");
        ctx.fillRect(x + 3 * s, slotTop, slotW - 6 * s, slotH);
        ctx.fillStyle = hit === i ? "#121211" : "#f7f6f2";
        const [a, b] = k === "ship" ? ["FREE", "SHIP"] : [k === "ten" ? "10%" : "15%", "OFF"];
        ctx.fillText(a, x + slotW / 2, slotTop + slotH * 0.45); ctx.fillText(b, x + slotW / 2, slotTop + slotH * 0.78);
      });
      if (ball) { ctx.fillStyle = "#e0a100"; ctx.beginPath(); ctx.arc(ball.x, ball.y, ballR, 0, Math.PI * 2); ctx.fill(); }
    };
    draw();
    let dropped = false;
    const land = (i) => { prize = SLOTS[i]; draw(null, i); won(); };
    return () => {
      if (dropped) return;
      dropped = true;
      $("popPrimary").disabled = true;
      if (reduceMotion) { land(Math.floor(Math.random() * n)); return; }
      // Released right above the top-center peg, so the chip always bounces and can never fall straight through.
      const ball = { x: W / 2 + (Math.random() - 0.5) * 6 * s, y: ballR + 2, vx: 0, vy: 0 };
      const hitDist = pegR + ballR;
      const frame = () => {
        ball.vy += 0.3 * s; ball.x += ball.vx; ball.y += ball.vy;
        for (const p of pegs) {
          const dx = ball.x - p.x, dy = ball.y - p.y, d = Math.hypot(dx, dy);
          if (d < hitDist && d > 0) {
            const nx = dx / d, ny = dy / d, dot = ball.vx * nx + ball.vy * ny;
            if (dot < 0) { ball.vx -= 1.5 * dot * nx; ball.vy -= 1.5 * dot * ny; }
            // A dead-center hit still kicks sideways, so the chip never balances on a peg.
            ball.vx += (Math.random() < 0.5 ? -1 : 1) * (0.8 + Math.random() * 1.6) * s;
            ball.vx *= 0.9; ball.vy *= 0.6;
            ball.x = p.x + nx * hitDist; ball.y = p.y + ny * hitDist;
          }
        }
        if (ball.x < ballR) { ball.x = ballR; ball.vx = Math.abs(ball.vx); }
        if (ball.x > W - ballR) { ball.x = W - ballR; ball.vx = -Math.abs(ball.vx); }
        if (ball.y >= slotTop + slotH * 0.3) { land(Math.min(n - 1, Math.max(0, Math.floor(ball.x / slotW)))); return; }
        draw(ball);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
  }

  /* ---------- Open, close, focus ---------- */
  function open() {
    if (root.classList.contains("open")) return;
    lastFocus = document.activeElement;
    root.dataset.variant = variant;
    media.src = IMAGES[variant];
    root.classList.add("open");
    document.documentElement.classList.add("pop-open");
    step1[variant]();
    tab.hidden = true;
    pop.focus();
  }
  function close() {
    if (!root.classList.contains("open")) return;
    root.classList.remove("open");
    document.documentElement.classList.remove("pop-open");
    store.set("ruak-popup-dismissed", Date.now());
    if (!store.get("ruak-popup-done", false)) showTab();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  const showTab = () => { tab.textContent = variant === "offer" ? "Free shipping, first order" : "Unlock your offer"; tab.hidden = false; };
  root.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
  tab.addEventListener("click", open);
  document.addEventListener("keydown", (e) => {
    if (!root.classList.contains("open")) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      const f = [...pop.querySelectorAll('button:not([disabled]), a[href], input, [tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent && getComputedStyle(el).visibility !== "hidden");
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- Trigger: 8 seconds or 35% scroll, never on load, not again for a week ---------- */
  const forced = !!params.get("popup");
  const eligible = forced || (!store.get("ruak-popup-done", false) && Date.now() - store.get("ruak-popup-dismissed", 0) > 7 * 864e5);
  const dockOpen = () => { const d = document.getElementById("dockPanel"); return d && !d.hidden; };
  if (forced) setTimeout(open, 400);
  else if (eligible) {
    let fired = false;
    const fire = () => { if (fired || dockOpen()) return; fired = true; removeEventListener("scroll", onScroll); open(); };
    const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; if (h > 0 && scrollY / h > 0.35) fire(); };
    setTimeout(fire, 8000);
    addEventListener("scroll", onScroll, { passive: true });
  } else if (!store.get("ruak-popup-done", false)) showTab();

  /* ---------- Demo dock controls ---------- */
  const dockBody = document.getElementById("dockBody");
  if (dockBody) {
    const sec = document.createElement("div");
    sec.innerHTML = `<h4>Sign-up popup</h4><p>Pick a variant, then show it. Each one asks for email, then phone.</p>
      <div class="dock-pop">${Object.entries(VARIANTS).map(([k, l]) => `<label><input type="radio" name="popVariant" value="${k}" ${k === variant ? "checked" : ""}> ${l}${k === "scratch" ? " (default)" : ""}</label>`).join("")}</div>
      <button type="button" class="dock-pop-show">Show popup</button><hr>`;
    dockBody.insertBefore(sec, dockBody.firstChild);
    sec.addEventListener("change", (e) => { variant = e.target.value; store.set("ruak-popup", variant); });
    sec.querySelector(".dock-pop-show").addEventListener("click", () => {
      store.set("ruak-popup-done", false);
      const closeDock = document.getElementById("dockClose");
      if (closeDock && !document.getElementById("dockPanel").hidden) closeDock.click();
      close();
      open();
    });
  }
})();
