(() => {
  "use strict";

  const CAP_PRICE = 40;
  const FREE_SHIP_AT = 80;
  const SHIP_FROM = 9.63;

  const COLORS = {
    bubblegum: {
      inside: "Blush", name: "Bubblegum", hex: "#e98bb8", stock: "low", thumb: "img/bg-f1.webp",
      gallery: [
        { img: "bg-1", alt: "Lucy smiling in the Bubblegum Skull Cap, wave side out" },
        { video: "bg-clip", alt: "Lucy blowing a bubble in the Bubblegum Skull Cap", tag: "Wave side" },
        { img: "bg-2", alt: "Close-up of the Bubblegum Skull Cap with a bubble of gum" },
        { img: "bg-3", alt: "Lucy pulling on headphones over the Bubblegum Skull Cap" },
        { img: "bg-4", alt: "Lucy crossing the street in the Bubblegum Skull Cap" },
        { img: "bg-5", alt: "Bubblegum Skull Cap worn wordmark side out", tag: "Wordmark side" }
      ],
      flats: ["img/bg-f1.webp", "img/bg-f2.webp", "img/bg-f3.webp", "img/bg-f4.webp"]
    },
    "true-black": {
      inside: "Cappuccino Foam", name: "True Black", hex: "#161616", stock: "ok", thumb: "img/tb-f1.webp", badge: "Best seller",
      gallery: [
        { img: "tb-1", alt: "Jake in his garage wearing the True Black Skull Cap, wordmark side out" },
        { video: "tb-clip", alt: "Jake in the True Black Skull Cap in his garage", tag: "Wordmark side" },
        { img: "tb-2", alt: "Jake sitting on a motorcycle in the True Black Skull Cap" },
        { img: "tb-3", alt: "Jake on a motorcycle inside the garage" },
        { img: "tb-4", alt: "Jake leaning over the handlebars" },
        { img: "tb-5", alt: "Jake in a truck doorway wearing the True Black Skull Cap" }
      ],
      flats: ["img/tb-f1.webp", "img/tb-f2.webp", "img/tb-f3.webp", "img/tb-f4.webp"]
    },
    "burnt-olive": {
      inside: "True Black", name: "Burnt Olive", hex: "#5a5d2e", stock: "ok", thumb: "img/bo-f1.webp", badge: "New",
      gallery: [
        { img: "bo-1", alt: "Close-up of the Burnt Olive Skull Cap, wordmark side out", tag: "Wordmark side" },
        { video: "bo-clip", alt: "Skater in the Burnt Olive Skull Cap" },
        { img: "bo-2", alt: "Burnt Olive Skull Cap worn wave side out by a truck", tag: "Wave side" },
        { img: "bo-3", alt: "Skater holding his board in the Burnt Olive Skull Cap" },
        { img: "bo-5", alt: "Skater sitting on a stone wall in the Burnt Olive Skull Cap" }
      ],
      flats: ["img/bo-f1.webp", "img/bo-f2.webp", "img/bo-f3.webp", "img/bo-f4.webp"]
    },
    "sky-blue": {
      inside: "Cappuccino Foam", name: "Sky Blue", hex: "#86a9d6", stock: "ok", thumb: "img/sb-f1.webp",
      gallery: [
        { img: "sb-1", alt: "Sky Blue Skull Cap worn wave side out", tag: "Wave side" },
        { img: "sb-2", alt: "Sky Blue Skull Cap worn inside out, cream with a blue wordmark", tag: "Reversed" },
        { img: "sb-3", alt: "Woman sitting in front of a stone wall wearing the Sky Blue Skull Cap" },
        { img: "wall", alt: "Skull Caps hung on a wall showing every color, both sides" }
      ],
      flats: ["img/sb-f1.webp", "img/sb-f2.webp", "img/sb-f3.webp", "img/sb-f4.webp"]
    },
    "hot-chocolate": {
      inside: "Cappuccino Foam", name: "Hot Chocolate", hex: "#6e4a3a", stock: "ok", thumb: "img/hc-f1.webp",
      gallery: [
        { img: "hc-1", alt: "Woman playing guitar by a window in the Hot Chocolate Skull Cap" },
        { img: "wall", alt: "Skull Caps hung on a wall showing every color, both sides" }
      ],
      flats: ["img/hc-f1.webp", "img/hc-f2.webp", "img/hc-f3.webp", "img/hc-f4.webp"]
    }
  };
  const ORDER = ["true-black", "bubblegum", "burnt-olive", "sky-blue", "hot-chocolate"]; // best seller leads
  const EXTRAS = {
    perf: {
      name: "Ruak Performance Cap", short: "Performance Cap", price: 50, img: "img/perf-1-sm.webp", group: "hats",
      title: "Performance Cap", color: "Crew Black", crumb: ["Hats", "hats"], eyebrow: "Crew Blacks Collection",
      hook: "Designed for movement and made for everyday wear. Lightweight nylon with a breathable mesh crown.",
      gallery: [
        { img: "perf-1", alt: "Portrait of a man wearing the black Ruak Performance Cap" },
        { img: "perf-2", alt: "The Ruak Performance Cap on a white background, tonal wordmark on the front" },
        { img: "perf-3", alt: "A camera operator on set wearing the Performance Cap" },
        { video: "perf-clip", alt: "A camera operator adjusting his rig in the Performance Cap" },
        { img: "perf-4", alt: "Close up of the wave on the back of the Performance Cap" },
        { img: "perf-5", alt: "The woven Ruak label inside the Performance Cap" },
        { img: "perf-6", alt: "Side profile of the Performance Cap behind a cinema camera" },
        { img: "perf-7", alt: "The snap strap and wave on the back of the cap" }
      ],
      story: "perf-clip",
      acc: [
        ["Details", [
          "Designed for movement and made for everyday wear, the Performance Cap balances technical function with understated design. Constructed from lightweight nylon with a breathable mesh crown, it delivers comfort through long runs, creative work, and everything in between. A mid-profile five-panel silhouette and tonal black-on-black branding keep the focus on thoughtful performance rather than unnecessary noise.",
          "Whether you're training, traveling, or taking a moment to reset, this cap was built to become part of your daily rhythm.",
          "• Lightweight nylon shell", "• Breathable mesh crown", "• Five-panel construction", "• Adjustable snapback closure", "• Tonal black-on-black Ruak logo"]],
        ["Fit", ["One size. Mid-profile five-panel with an adjustable snapback closure."]],
        ["Shipping", ["Domestic orders ship USPS Ground Advantage. Rates and any active offers show in your bag before checkout."]]
      ],
      pair: ["tee", "true-black", "burnt-olive"]
    },
    tee: {
      name: "Heavyweight Tee · Crew Black", short: "Heavyweight Tee", price: 50, img: "img/tee-1-sm.webp", group: "tees", sizes: ["S", "M", "L", "XL", "XXL"],
      title: "Heavyweight Tee", color: "Crew Black", crumb: ["Tees", "tees"], eyebrow: "Crew Blacks Collection",
      hook: "This shirt is meant to become your own. Heavyweight, garment-dyed cotton that fades in a way that's unique to you.",
      gallery: [
        { img: "tee-1", alt: "A man in the Heavyweight Tee, front, wave on the chest" },
        { img: "tee-2", alt: "The back of the Heavyweight Tee: Ruak, Creative Well-Being" },
        { img: "tee-3", alt: "Two crew members, one showing the Ruak print on the back of the tee" },
        { video: "tee-clip", alt: "A woman on a call in the Heavyweight Tee" },
        { img: "tee-4", alt: "Close up of the wave on the tee while working on a laptop" },
        { img: "tee-5", alt: "Two friends laughing in Crew Black tees" },
        { img: "tee-6", alt: "Black and white shot of the crew between takes" }
      ],
      story: "tee-clip",
      acc: [
        ["Details", [
          "This shirt is meant to become your own. Built from heavyweight, garment-dyed cotton, it's designed to change with wear, washing, movement, and time. The black will gradually fade in a way that's unique to you, creating a lived-in finish that reflects the life it's been a part of. We encourage you to crop it, shape it, and wear it often, allowing the fit and character of the garment to evolve specifically to your body and routine.",
          "Even the artwork was designed with this idea in mind. Hidden beneath the back wordmark is a tonal Ruak logo printed in black-on-black. At first, it sits quietly in the background, but as the shirt fades and develops its own patina, the logo slowly reveals itself. Like the garment itself, it's a reminder that some things become more meaningful with time, wear, and the marks left behind from living in them.",
          "• 7.6 oz./yd² (260 GSM), 100% ring-spun combed cotton", "• Heavyweight pigment-dyed jersey", "• Double-needle top stitch on sleeves and bottom hem", "• Side seams"]],
        ["Fit", ["Oversized, boxy fit.", "• 5'3\" female model wearing size S", "• 6'0\" male model wearing size L"]],
        ["Shipping", ["Domestic orders ship USPS Ground Advantage. Rates and any active offers show in your bag before checkout."]]
      ],
      pair: ["perf", "true-black", "hot-chocolate"]
    },
    ruakcap: {
      name: "Ruak Cap", short: "Ruak Cap", price: 42, img: "img/rcap-1-sm.webp", group: "hats", soldOut: true,
      title: "Ruak Cap", color: "Coffee Bean", crumb: ["Hats", "hats"], eyebrow: "The Lifestyle Cap",
      hook: "Designed to be worn every day. A cotton twill exterior, structured mesh crown, and classic five-panel silhouette.",
      gallery: [
        { img: "rcap-1", alt: "The Ruak Cap in Coffee Bean with a Bone Ruak wordmark" },
        { img: "rcap-2", alt: "The wave stitched on the back of the Coffee Bean Ruak Cap" }
      ],
      acc: [
        ["Details", [
          "Designed to be worn every day, the Lifestyle Cap pairs timeless materials with thoughtful simplicity. A cotton twill exterior, structured mesh crown, and classic five-panel silhouette create a cap that feels equally at home on morning coffee runs, afternoons in the studio, and evenings spent with friends. Comfortable from the first wear and made to age alongside you, it's a piece built for the rhythms of everyday life.",
          "Finished in our signature Coffee Bean and Bone colorway with subtle Ruak detailing, the Lifestyle Cap is an everyday reminder to slow down, stay present, and make space for what matters."]],
        ["Fit", ["One size. Classic five-panel silhouette."]],
        ["Shipping", ["Domestic orders ship USPS Ground Advantage. Rates and any active offers show in your bag before checkout."]]
      ],
      pair: ["perf", "tee", "true-black"]
    }
  };

  /* ---------- Creators ----------
     One template, one entry per creator. A link like ruakco.com/lucy lands here with ?ref=lucy.
     tier 1 = we have their own shoot, tier 3 = no usable photos, so Ruak's photos carry it. */
  const CREATORS = {
    lucy: {
      name: "Lucy", handle: "@lucyvoll", tier: 1, color: "bubblegum", avatar: "img/av-lucy.webp", code: "LUCY",
      gallery: [
        { img: "bg-4", alt: "Lucy crossing the street in the Bubblegum Skull Cap" },
        { img: "lucy-2", alt: "Lucy leaning on a wall in the Bubblegum Skull Cap" },
        { img: "bg-2", alt: "Lucy blowing a bubble in the Bubblegum Skull Cap" },
        { img: "bg-3", alt: "Lucy pulling on headphones over the Bubblegum Skull Cap" },
        { img: "bg-1", alt: "Lucy smiling in the Bubblegum Skull Cap" },
        { img: "worn-lucy", alt: "Lucy standing on the street in the Bubblegum Skull Cap" }
      ],
      quote: "Modeled by our competitive bubble blowing queen.",
      cite: "Ruak, on Lucy's post"
    },
    jake: {
      name: "Jake's Garage", pick: "Garage certified", handle: "@jakesgarage__", tier: 1, color: "true-black", avatar: "img/av-jake.webp", code: "JAKE",
      gallery: null, // his garage shoot is already the True Black gallery
      quote: "Our best seller, the True Black Skull Cap, is now officially garage certified.",
      cite: "Ruak, on Jake's post"
    },
    josh: {
      // Minimal setup: just a handle, a photo and a color. No custom gallery or quote needed.
      name: "@joshnachoz2", handle: "@joshnachoz2", tier: 3, color: "burnt-olive", avatar: "img/av-josh.webp", code: "JOSH",
      gallery: null,
      quote: null
    }
  };

  const params = new URLSearchParams(location.search);
  const creator = CREATORS[params.get("ref")] || null;

  const WORN = [
    { name: "Lucy", handle: "@lucyvoll", color: "bubblegum", img: "worn-lucy", href: "product.html?ref=lucy", cta: "Lucy's pick" },
    { name: "Jake's Garage", handle: "@jakesgarage__", color: "true-black", img: "worn-jake", href: "product.html?ref=jake", cta: "Jake's pick" },
    { name: "@joshnachoz2", handle: "", color: "burnt-olive", img: "worn-skate", href: "product.html?ref=josh", cta: "Shop Burnt Olive" }
  ];

  /* ---------- Promo presets ---------- */
  const nextFridayNoonCT = () => {
    const now = new Date();
    const t = new Date(now);
    t.setUTCHours(18, 0, 0, 0); // 12:00 CST
    const add = (5 - t.getUTCDay() + 7) % 7;
    t.setUTCDate(t.getUTCDate() + add);
    if (t <= now) t.setUTCDate(t.getUTCDate() + 7);
    return t;
  };
  const launchEnds = (() => {
    let start = null;
    try { start = Number(sessionStorage.getItem("ruak-launch-start")); } catch (e) { /* storage blocked */ }
    if (!start) {
      start = Date.now() - (5 * 60 + 12) * 60 * 1000;
      try { sessionStorage.setItem("ruak-launch-start", String(start)); } catch (e) { /* storage blocked */ }
    }
    return new Date(start + 24 * 3600 * 1000);
  })();

  const PRESETS = {
    off: { label: "Off", bar: null },
    drop: {
      label: "Drop countdown",
      bar: () => `<span class="pill">Next drop</span><span>New colors land Friday, noon CST</span><span class="clock" data-until="${nextFridayNoonCT().toISOString()}"></span><a href="#wlForm">Get first access</a>`
    },
    launch24: {
      label: "Launch day: free shipping 24h",
      bar: () => `<span>Winter '26 is live. Free domestic shipping for the first 24 hours.</span><span class="clock" data-until="${launchEnds.toISOString()}"></span>`,
      note: "Free domestic shipping, launch window",
      ship: () => ({ cost: 0, label: "Free" })
    },
    threshold: {
      label: "Free shipping on $80+",
      bar: () => `<span>Free domestic shipping on 2+ caps.</span>`,
      note: "Free domestic shipping on 2+ caps",
      meter: true,
      ship: (sub) => sub >= FREE_SHIP_AT ? { cost: 0, label: "Free" } : { cost: null, label: `From $${SHIP_FROM.toFixed(2)}` }
    },
    event: {
      label: "Event: run club",
      bar: () => `<span class="pill">Event</span><span>Ruak Run Club. Saturday, 8am, Nashville.</span><a href="#">RSVP</a>`
    },
    sale: {
      label: "10% off weekend",
      bar: () => `<span>10% off everything this weekend. Applied in your bag.</span>`,
      note: "10% off applied in your bag",
      discount: 0.10
    }
  };
  if (creator) {
    PRESETS.creator = {
      label: `${creator.name}'s offer`,
      bar: () => `${avatarHtml(creator, "promo-av")}<span><b>${esc(creator.name)}</b> sent you free domestic shipping.</span>`,
      note: `Free domestic shipping, from ${creator.name}`,
      ship: () => ({ cost: 0, label: "Free" }),
      code: creator.code
    };
  }
  const PAIR_LEDE = {
    threshold: "Two caps ship free.",
    launch24: "Shipping is free today, one cap or two.",
    sale: "10% off both this weekend."
  };

  /* ---------- State ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };
  let color = COLORS[params.get("color")] ? params.get("color") : (creator ? creator.color : "true-black");
  let preset = PRESETS[params.get("promo")] ? params.get("promo") : (creator ? "creator" : store.get("ruak-promo", "threshold"));
  if (!PRESETS[preset]) preset = "threshold";
  let cart = store.get("ruak-cart", []);
  if (!Array.isArray(cart)) cart = [];
  const baseOf = (id) => String(id).split(":")[0];
  const sizeOf = (id) => String(id).split(":")[1] || "";
  const validLine = (id) => {
    if (COLORS[id]) return true;
    const x = EXTRAS[baseOf(id)];
    if (!x || x.soldOut) return false;
    return x.sizes ? x.sizes.includes(sizeOf(id)) : !sizeOf(id);
  };
  cart = cart.filter(l => l && typeof l.qty === "number" && l.qty > 0 && validLine(l.id));

  const $ = (id) => document.getElementById(id);
  const validEmail = (v) => /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i.test(v);
  const IS_PDP = !!document.getElementById("swatches");
  const HAS_GALLERY = !!document.getElementById("gallery");
  const ITEM_KEY = document.getElementById("itemBuy") ? (EXTRAS[params.get("p")] ? params.get("p") : "tee") : null;
  const esc = (s) => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const pickLabel = (cr) => cr.pick || (cr.tier === 1 ? `${cr.name}'s pick` : `Picked by ${cr.handle}`);
  const avatarHtml = (cr, cls = "av") => cr.avatar
    ? `<img class="${cls}" src="${cr.avatar}" alt="" width="60" height="60">`
    : `<span class="${cls} initial" aria-hidden="true">${esc(cr.handle.replace("@", "").charAt(0).toUpperCase())}</span>`;
  const money = (n) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast ---------- */
  let toastTimer;
  const toast = (msg) => {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  };

  /* ---------- Promo bar ---------- */
  let clockTimer;
  const tick = () => {
    document.querySelectorAll(".promo .clock").forEach(el => {
      const ms = new Date(el.dataset.until) - Date.now();
      if (ms <= 0) { el.textContent = "Live now"; return; }
      const s = Math.floor(ms / 1000);
      const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      const pad = (n) => String(n).padStart(2, "0");
      el.textContent = (d ? d + "d " : "") + `${pad(h)}:${pad(m)}:${pad(sec)}`;
    });
  };
  const renderPromo = () => {
    const p = PRESETS[preset];
    const bar = $("promo");
    clearInterval(clockTimer);
    if (!p.bar) { bar.hidden = true; bar.innerHTML = ""; }
    else { bar.hidden = false; bar.innerHTML = p.bar(); tick(); clockTimer = setInterval(tick, 1000); }

    const unit = p.discount ? money(CAP_PRICE * (1 - p.discount)) : money(CAP_PRICE);
    if (IS_PDP) {
      $("priceNote").textContent = p.note || "Shipping and any offers show in your bag";
      const priceEl = document.querySelector(".price");
      if (p.discount) priceEl.innerHTML = `${unit} <s class="was">${money(CAP_PRICE)}</s>`;
      else priceEl.textContent = unit;
      $("stickyPrice").textContent = unit;
      document.querySelector("#pairTitle + .lede").textContent = PAIR_LEDE[preset] || "Two caps ship free.";
    }
    document.querySelectorAll("[data-price]").forEach(el => { el.textContent = unit; });
    document.querySelectorAll('#dockOptions input').forEach(i => { i.checked = i.value === preset; });
    renderCart();
  };

  const buildDock = () => {
    const wrap = $("dockOptions");
    wrap.innerHTML = Object.entries(PRESETS).map(([k, p]) =>
      `<label><input type="radio" name="preset" value="${k}"> ${p.label}</label>`).join("");
    wrap.addEventListener("change", (e) => {
      preset = e.target.value;
      store.set("ruak-promo", preset);
      renderPromo();
    });
    const panel = $("dockPanel"), toggle = $("dockToggle"), hint = $("dockHint");
    const setDock = (open) => {
      panel.hidden = !open;
      $("dockScrim").hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      hint.hidden = true;
      if (open) $("dockClose").focus(); else toggle.focus();
    };
    toggle.addEventListener("click", () => setDock(panel.hidden));
    $("dockClose").addEventListener("click", () => setDock(false));
    $("dockScrim").addEventListener("click", () => setDock(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) setDock(false); });
    // First visit only: point at the panel so reviewers know it exists.
    if (!store.get("ruak-dock-hinted", false) && !$("dock").hidden) {
      setTimeout(() => { if (panel.hidden) hint.hidden = false; }, 2500);
      setTimeout(() => { hint.hidden = true; }, 9000);
      store.set("ruak-dock-hinted", true);
    }
  };

  /* ---------- Gallery ---------- */
  let videoObserver;
  const renderGallery = (list) => {
    const g = $("gallery");
    const slides = list || ((creator && creator.gallery && color === creator.color) ? creator.gallery : COLORS[color].gallery);
    g.innerHTML = slides.map((s, i) => {
      const tag = s.tag ? `<span class="slide-tag">${s.tag}</span>` : "";
      if (s.video) {
        return `<div class="slide"><video muted loop playsinline preload="none" poster="video/${s.video}.webp" aria-label="${s.alt}"><source src="video/${s.video}.mp4" type="video/mp4"></video>${tag}</div>`;
      }
      const eager = i === 0 ? 'fetchpriority="high"' : 'loading="lazy"';
      return `<div class="slide"><img src="img/${s.img}.webp" srcset="img/${s.img}-sm.webp 700w, img/${s.img}.webp 1400w" sizes="(max-width: 960px) 100vw, 640px" width="1400" height="1866" alt="${s.alt}" ${eager} decoding="async">${tag}</div>`;
    }).join("");
    g.scrollLeft = 0;
    updateCount();
    watchVideos(g);
  };
  const updateCount = () => {
    const g = $("gallery");
    const max = g.scrollWidth - g.clientWidth;
    const frac = max > 0 ? g.scrollLeft / max : 0;
    const n = g.children.length || 1;
    const bar = $("gBar");
    bar.style.width = (100 / n) + "%";
    bar.style.transform = `translateX(${frac * (n - 1) * 100}%)`;
    $("gPrev").disabled = g.scrollLeft <= 4;
    $("gNext").disabled = g.scrollLeft >= max - 4;
  };
  const stepGallery = (dir) => {
    const g = $("gallery");
    const w = g.children[0] ? g.children[0].getBoundingClientRect().width + 6 : g.clientWidth;
    g.scrollBy({ left: dir * w, behavior: reduceMotion ? "auto" : "smooth" });
  };
  const watchVideos = (root) => {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      root.querySelectorAll("video").forEach(v => { v.controls = true; });
      return;
    }
    if (!videoObserver) {
      videoObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
          const v = e.target;
          if (e.isIntersecting) { v.play().catch(() => { v.controls = true; }); }
          else { v.pause(); }
        });
      }, { threshold: 0.4 });
    }
    root.querySelectorAll("video").forEach(v => videoObserver.observe(v));
  };

  /* ---------- Swatches + buy box ---------- */
  const renderSwatches = () => {
    $("swatches").innerHTML = ORDER.map(k => {
      const c = COLORS[k];
      return `<button class="swatch" type="button" role="radio" aria-checked="${k === color}" data-color="${k}" tabindex="${k === color ? 0 : -1}"><span class="swatch-chip" data-hex="${c.hex}"></span>${c.name}</button>`;
    }).join("");
    $("swatches").querySelectorAll(".swatch-chip").forEach(el => { el.style.background = el.dataset.hex; });
  };
  const isPhone = () => matchMedia("(max-width: 960px)").matches;
  // Phone: the photo strip pins under the header and page scroll walks it through every image
  // before the info sheet slides up. Spacer height sets how much scroll each image gets.
  const PER_IMAGE = 0.55; // fraction of the screen height scrolled per image
  // iOS Safari fires resize as its toolbar collapses mid-scroll. Recomputing the spacer then
  // changes the page height under the finger and the photos jump, so only width changes count.
  let pinnedW = 0, pinnedH = 0;
  const pinGallery = () => {
    const spacer = $("gSpacer");
    if (!isPhone()) { spacer.style.height = ""; pinnedW = 0; return; }
    if (innerWidth === pinnedW) { driveGallery(); return; }
    pinnedW = innerWidth;
    pinnedH = Math.max(innerHeight, document.documentElement.clientHeight);
    document.documentElement.style.setProperty("--bar-h", ($("stickyBuy").offsetHeight || 132) + "px");
    const n = $("gallery").children.length;
    spacer.style.height = Math.round(Math.max(0, n - 1) * pinnedH * PER_IMAGE) + "px";
    driveGallery();
  };
  const driveGallery = () => {
    if (!isPhone()) return;
    const g = $("gallery"), spacer = $("gSpacer");
    const span = spacer.offsetHeight;
    if (!span) return;
    const start = document.querySelector(".pdp").getBoundingClientRect().top + scrollY - $("header").offsetHeight;
    const steps = g.children.length - 1;
    const p = Math.min(1, Math.max(0, (scrollY - start) / span)) * steps;
    // Each photo rests full-frame for the first 30% of its stretch, then eases to the next.
    const i = Math.min(Math.floor(p), steps - 1);
    const t = Math.min(1, Math.max(0, (p - i - 0.3) / 0.7));
    const eased = t * t * (3 - 2 * t);
    g.scrollLeft = (steps > 0 ? (i + eased) / steps : 0) * (g.scrollWidth - g.clientWidth);
  };
  const revealGallery = () => {
    const top = document.querySelector(".pdp").getBoundingClientRect().top + scrollY - $("header").offsetHeight;
    const gTop = $("gallery").getBoundingClientRect().top;
    if (gTop < $("header").offsetHeight - 4 || gTop > innerHeight * 0.6) {
      scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
    }
  };
  const setColor = (k, opts = {}) => {
    if (!COLORS[k]) return;
    color = k;
    const c = COLORS[k];
    $("colorTitle").textContent = c.name;
    $("colorName").textContent = c.name;
    $("capHook").textContent = `100% merino wool reversible skull cap. ${c.name} on one side, ${c.inside} on the other.`;
    $("capColorway").textContent = `${c.name} / ${c.inside}`;
    const isPick = creator && color === creator.color;
    document.title = isPick ? `${pickLabel(creator)}: Skull Cap, ${c.name} | Ruak (concept)` : `Skull Cap, ${c.name} | Ruak (concept)`;
    const chip = $("creatorChip");
    chip.hidden = !isPick;
    if (isPick) {
      const line = creator.quote ? `“${esc(creator.quote)}”` : `${esc(creator.handle)} sent you free domestic shipping.`;
      chip.innerHTML = `${avatarHtml(creator)}<span class="chip-text"><b>${esc(pickLabel(creator))}</b><small>${line}</small></span>`;
    }
    const stock = $("stockNote");
    stock.textContent = c.stock === "low" ? "Only a few left" : (c.badge || "In stock");
    stock.className = "stock " + (c.stock === "low" ? "low" : "ok");
    $("stickyName").textContent = isPick ? `${pickLabel(creator)} · ${c.name}` : `Skull Cap · ${c.name}`;
    $("sbChip").style.background = c.hex;
    renderQuickSwatches();
    renderSwatches();
    renderGallery();
    renderWays();
    renderPair();
    const url = new URL(location.href);
    url.searchParams.set("color", k);
    history.replaceState(null, "", url);
    if (opts.focus) document.querySelector(`.swatch[data-color="${k}"]`).focus();
    requestAnimationFrame(() => { pinnedW = 0; pinGallery(); });
    if (opts.reveal) revealGallery();
  };
  const bindSwatches = () => {
    const sw = $("swatches");
    sw.addEventListener("click", (e) => {
      const b = e.target.closest(".swatch");
      if (b) setColor(b.dataset.color, { reveal: true });
    });
    sw.addEventListener("keydown", (e) => {
      const i = ORDER.indexOf(color);
      let n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = ORDER[(i + 1) % ORDER.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = ORDER[(i - 1 + ORDER.length) % ORDER.length];
      if (n) { e.preventDefault(); setColor(n, { focus: true }); }
    });
  };

  /* ---------- Quick buy bar ---------- */
  const renderQuickSwatches = () => {
    const box = $("sbSwatches");
    box.innerHTML = ORDER.map(k => `<button type="button" data-qcolor="${k}" aria-pressed="${k === color}"><i data-hex="${COLORS[k].hex}"></i>${COLORS[k].name}</button>`).join("");
    box.querySelectorAll("i").forEach(el => { el.style.background = el.dataset.hex; });
  };
  const bindQuickBuy = () => {
    const btn = $("sbColorBtn"), box = $("sbSwatches");
    const close = () => { box.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      box.hidden = !box.hidden;
      btn.setAttribute("aria-expanded", String(!box.hidden));
      if (!box.hidden) box.querySelector('[aria-pressed="true"]').focus();
    });
    document.addEventListener("click", (e) => { if (!box.hidden && !e.target.closest(".sb-pick")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) { close(); btn.focus(); } });
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-qcolor]");
      if (!b) return;
      box.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      setColor(b.dataset.qcolor, { reveal: true });
    });
  };

  /* ---------- Creator card ---------- */
  const renderCreatorCard = () => {
    const card = $("creatorCard");
    if (!creator) { card.hidden = true; return; }
    card.hidden = false;
    const title = esc(pickLabel(creator));
    const quote = creator.quote
      ? `<blockquote>“${esc(creator.quote)}”<cite>${esc(creator.cite)}</cite></blockquote>`
      : `<blockquote>${esc(creator.handle)}'s color is already selected, and the free shipping is on them.</blockquote>`;
    card.innerHTML = `${avatarHtml(creator)}<div><h2>${title}</h2><p class="who"><a href="#">${esc(creator.handle)}</a> · ${esc(COLORS[creator.color].name)}</p>${quote}</div>`;
  };

  const buildCreatorDock = () => {
    const box = $("dockCreators");
    const cur = creator ? params.get("ref") : null;
    const links = [["", "No creator (normal page)"], ["lucy", "Lucy: her post's photos + caption"], ["jake", "Jake's Garage: his shoot + caption"], ["josh", "@joshnachoz2: minimal, handle + color only"]];
    box.innerHTML = `<h4>Creator links</h4><p>Same page, one entry per creator. The link credits the sale to them.</p><div class="creators">${links.map(([k, label]) =>
      `<a href="product.html${k ? `?ref=${k}` : ""}" ${(cur || "") === k ? 'aria-current="page"' : ""}>${label}</a>`).join("")}</div><hr>`;
  };

  /* ---------- Four ways ---------- */
  const renderWays = () => {
    const c = COLORS[color];
    const grid = $("waysGrid");
    // Same side of the cap, right side out and inside out, so the color swap is the only difference
    grid.innerHTML = `<ul class="ways two">${[[0, "Right side out"], [2, "Inside out"]].map(([i, label]) =>
      `<li><figure><img src="${c.flats[i]}" width="280" height="280" loading="lazy" alt="${c.name} Skull Cap, ${label.toLowerCase()}"><figcaption>${label}</figcaption></figure></li>`).join("")}</ul>`;
  };

  /* ---------- Worn by + pair ---------- */
  const renderWorn = () => {
    if (!$("worn")) return;
    $("worn").innerHTML = WORN.filter(w => !(creator && w.href && w.href.includes(`ref=${params.get("ref")}`))).map(w =>
      `<a class="worn-card" href="${w.href || "#"}" data-color="${w.color}"><img src="img/${w.img}-sm.webp" width="700" height="933" loading="lazy" alt="${w.name} wearing the ${COLORS[w.color].name} Skull Cap"><span class="worn-meta"><span><b>${w.name}</b><small>${w.handle ? `${w.handle} · ` : ""}${COLORS[w.color].name}</small></span><span class="tagline">${w.cta}</span></span></a>`).join("");
    $("worn").addEventListener("click", (e) => {
      const a = e.target.closest(".worn-card");
      if (!a || a.getAttribute("href") !== "#") return;
      e.preventDefault();
      setColor(a.dataset.color);
      scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  };
  const renderPair = () => {
    const others = ORDER.filter(k => k !== color).slice(0, 3);
    $("pair").innerHTML = others.map(k => {
      const c = COLORS[k];
      return `<div class="pair-card"><img src="img/${c.gallery[0].img}-sm.webp" loading="lazy" width="700" height="875" alt="${c.name} Skull Cap"><div class="pair-body"><h3>Skull Cap · ${c.name}</h3><p>${money(CAP_PRICE)}</p><button class="btn ghost" type="button" data-add="${k}">Add</button></div></div>`;
    }).join("") + `<div class="pair-card"><a href="item.html?p=perf"><img src="${EXTRAS.perf.img}" loading="lazy" width="700" height="933" alt="Ruak Performance Cap"></a><div class="pair-body"><h3>${EXTRAS.perf.name}</h3><p>${money(EXTRAS.perf.price)}</p><button class="btn ghost" type="button" data-add="perf">Add</button></div></div>`;
  };

  /* ---------- Swipe dots under phone scroll rows ---------- */
  const bindSwipeDots = () => {
    document.querySelectorAll(".shop-grid:not(.all), .worn").forEach(row => {
      const n = row.children.length;
      if (n < 2) return;
      const dots = document.createElement("div");
      dots.className = "swipe-dots";
      dots.setAttribute("aria-hidden", "true");
      dots.innerHTML = "<i></i>".repeat(n);
      row.after(dots);
      const marks = [...dots.children];
      let ticking = false;
      const update = () => {
        ticking = false;
        const max = row.scrollWidth - row.clientWidth;
        const i = max > 0 ? Math.round((row.scrollLeft / max) * (n - 1)) : 0;
        marks.forEach((m, j) => m.classList.toggle("on", j === i));
      };
      row.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      update();
    });
  };

  /* ---------- Storytelling ---------- */
  const STORIES = [
    { id: "pHNe7cf2XXU", series: "spotlight", label: "Creator Spotlight", name: "Joseph Martin", feature: true },
    { id: "PsBqmwWiyyU", series: "spotlight", label: "Dan Alber", name: "Did You Keep Your Promise?" },
    { id: "n6M-l6C6FUc", series: "spotlight", label: "Creator Spotlight", name: "Cedrick Jones" },
    { id: "-fHeChxgthE", series: "spotlight", label: "Creator Spotlight", name: "Michael Lavecchia" },
    { id: "HQFU8RVBQ_k", series: "burnout", label: "Creative Burnout 001", name: "Harrison Shook" },
    { id: "8jDI61DAHLc", series: "burnout", label: "Creative Burnout 002", name: "Chirag Challa" },
    { id: "_MebPiyJFDw", series: "crew", label: "Crew Blacks Collection", name: "Trail" },
    { id: "aHpBiQVX_RY", series: "crew", label: "Crew Blacks Collection", name: "Track" }
  ];
  const storyCard = (v, big) => `<figure class="story-card${big ? " big" : ""}">
      <button class="story-play" type="button" data-yt="${v.id}" aria-label="Play ${esc(v.label)}: ${esc(v.name)}">
        <img src="img/yt-${v.id}${big ? "" : "-sm"}.webp" width="${big ? 1280 : 640}" height="${big ? 720 : 360}" ${big ? "" : 'loading="lazy" '}alt="">
        <span class="play-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
      </button>
      <figcaption><span>${esc(v.label)}</span><b>${esc(v.name)}</b></figcaption>
    </figure>`;
  const renderStories = () => {
    const feat = $("storyFeature");
    if (!feat) return;
    const f = STORIES.find(v => v.feature);
    feat.innerHTML = storyCard(f, true);
    document.querySelectorAll(".story-grid").forEach(ul => {
      ul.innerHTML = STORIES.filter(v => v.series === ul.dataset.series && !v.feature).map(v => `<li>${storyCard(v, false)}</li>`).join("");
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".story-play");
      if (!b) return;
      const id = b.dataset.yt;
      if (!/^[\w-]{11}$/.test(id)) return;
      const fr = document.createElement("iframe");
      fr.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      fr.title = b.getAttribute("aria-label").replace(/^Play /, "");
      fr.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      fr.allowFullscreen = true;
      fr.className = "story-frame";
      b.replaceWith(fr);
    });
  };

  const bindNotify = (root) => {
    root.querySelectorAll(".notify").forEach(f => {
      const row = f.querySelector(".notify-row"), input = f.querySelector("input"), msg = f.querySelector(".form-msg");
      const opener = f.querySelector(".notify-open");
      if (opener) opener.addEventListener("click", (e) => { e.currentTarget.hidden = true; row.hidden = false; input.focus(); });
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const v = input.value.trim();
        if (!validEmail(v)) { input.setAttribute("aria-invalid", "true"); msg.className = "form-msg err"; msg.textContent = "Check the email for a typo, like a missing dot or @."; input.focus(); return; }
        row.hidden = true;
        msg.className = "form-msg ok";
        msg.textContent = "Done. You'll get one email when it's back.";
      });
    });
  };

  /* ---------- Item pages (tee, hats) ---------- */
  let itemSize = "";
  const renderItem = () => {
    const k = ITEM_KEY, x = EXTRAS[k];
    document.title = `${x.title}, ${x.color} | Ruak (concept)`;
    $("itemCrumb").textContent = x.crumb[0];
    $("itemCrumb").href = `shop.html#${x.crumb[1]}`;
    $("itemEyebrow").textContent = x.eyebrow;
    $("itemName").textContent = x.title;
    $("itemColor").textContent = x.color;
    $("itemPrice").textContent = money(x.price);
    $("itemStock").textContent = x.soldOut ? "Sold out" : "In stock";
    $("itemStock").classList.toggle("sold", !!x.soldOut);
    $("itemHook").textContent = x.hook;
    $("stickyName").textContent = `${x.title} · ${x.color}`;
    $("stickyPrice").textContent = money(x.price);

    const opts = $("itemOptions");
    if (x.soldOut) {
      opts.innerHTML = `<form class="notify open" novalidate><p class="notify-lede">Get one email when it's back. Nothing else.</p><div class="notify-row"><label class="sr-only" for="n-item">Email for restock alert</label><input id="n-item" type="email" inputmode="email" autocomplete="email" placeholder="you@email.com" maxlength="254"><button class="btn" type="submit">Notify me</button></div><p class="form-msg" role="status" aria-live="polite"></p></form>`;
      $("itemBuy").hidden = true;
      bindNotify(opts);
    } else if (x.sizes) {
      opts.innerHTML = `<div class="opt-label"><span>Size: <b id="sizeName">Choose a size</b></span></div>
        <div class="sizes" id="sizes" role="radiogroup" aria-label="Size">${x.sizes.map((z, i) => `<button class="size" type="button" role="radio" aria-checked="false" tabindex="${i ? -1 : 0}" data-size="${z}">${z}</button>`).join("")}</div>
        <p class="form-msg err size-msg" id="sizeMsg" role="status" aria-live="polite"></p>`;
      const box = $("sizes");
      const pick = (z, focus) => {
        itemSize = z;
        box.querySelectorAll(".size").forEach(b => {
          const on = b.dataset.size === z;
          b.setAttribute("aria-checked", String(on));
          b.tabIndex = on ? 0 : -1;
          if (on && focus) b.focus();
        });
        $("sizeName").textContent = z;
        $("sizeMsg").textContent = "";
        $("stickyName").textContent = `${x.title} · ${z}`;
      };
      box.addEventListener("click", (e) => { const b = e.target.closest(".size"); if (b) pick(b.dataset.size); });
      box.addEventListener("keydown", (e) => {
        const i = Math.max(0, x.sizes.indexOf(itemSize));
        let n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = x.sizes[(i + 1) % x.sizes.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = x.sizes[(i - 1 + x.sizes.length) % x.sizes.length];
        if (n) { e.preventDefault(); pick(n, true); }
      });
    } else {
      opts.innerHTML = `<div class="opt-label"><span>Size: <b>One size, adjustable</b></span></div>`;
    }

    const accBody = (ps) => {
      const paras = ps.filter(p => !p.startsWith("• ")).map(p => `<p>${esc(p)}</p>`).join("");
      const bullets = ps.filter(p => p.startsWith("• ")).map(p => `<li>${esc(p.slice(2))}</li>`).join("");
      return paras + (bullets ? `<ul class="acc-list">${bullets}</ul>` : "");
    };
    $("itemAcc").innerHTML = x.acc.map(([t, ps], i) => `<details${i ? "" : " open"}><summary>${t}</summary><div class="acc-body">${accBody(ps)}</div></details>`).join("");

    if (x.story) {
      const v = $("itemStoryVideo");
      v.poster = `video/${x.story}.webp`;
      v.setAttribute("aria-label", x.gallery.find(s => s.video).alt);
      v.innerHTML = `<source src="video/${x.story}.mp4" type="video/mp4">`;
      $("itemStory").hidden = false;
    }

    $("pair").innerHTML = x.pair.map(id => {
      const ex = EXTRAS[id];
      const href = ex ? `item.html?p=${id}` : `product.html?color=${id}`;
      const name = ex ? ex.name : `Skull Cap · ${COLORS[id].name}`;
      const img = ex ? ex.img : `img/${COLORS[id].gallery[0].img}-sm.webp`;
      const action = ex && ex.soldOut ? `<a class="btn ghost" href="${href}">Sold out</a>`
        : ex && ex.sizes ? `<a class="btn ghost" href="${href}">Choose size</a>`
        : `<button class="btn ghost" type="button" data-add="${id}">Add</button>`;
      return `<div class="pair-card"><a href="${href}"><img src="${img}" loading="lazy" width="700" height="933" alt="${esc(name)}"></a><div class="pair-body"><h3>${esc(name)}</h3><p>${money(ex ? ex.price : CAP_PRICE)}</p>${action}</div></div>`;
    }).join("");

    const addItem = (btn) => {
      if (x.sizes && !itemSize) {
        $("sizeMsg").textContent = "Pick a size first.";
        const first = $("sizes").querySelector(".size");
        const top = $("sizes").getBoundingClientRect().top;
        if (top < 80 || top > innerHeight - 120) $("sizes").scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
        first.focus({ preventScroll: true });
        return;
      }
      add(x.sizes ? `${k}:${itemSize}` : k, btn);
    };
    $("addBtn").addEventListener("click", (e) => addItem(e.currentTarget));
    $("stickyAdd").addEventListener("click", (e) => addItem(e.currentTarget));
    $("shopPayBtn").addEventListener("click", () => toast("Concept: Shop Pay opens Shopify's express checkout in this same tab."));

    renderGallery(x.gallery);
    requestAnimationFrame(() => { pinnedW = 0; pinGallery(); });
  };

  /* ---------- Homepage shop grid ---------- */
  const renderShopGrid = () => {
    const grid = $("shopGrid");
    if (!grid) return;
    const capCards = ORDER.map(k => {
      const c = COLORS[k];
      const tag = c.stock === "low" ? "Only a few left" : (c.badge || "");
      return `<article class="shop-card" data-group="skull">
        <a class="shop-media" href="product.html?color=${k}">
          <img class="on-model" src="img/${c.gallery[0].img}-sm.webp" width="700" height="933" loading="lazy" alt="${c.name} Skull Cap, worn">
          <img class="flat" src="${c.thumb}" width="280" height="280" loading="lazy" alt="">
          ${tag ? `<span class="shop-tag">${tag}</span>` : ""}
        </a>
        <div class="shop-body">
          <a href="product.html?color=${k}"><h3><i data-hex="${c.hex}"></i>${grid.dataset.scope === "all" ? `Skull Cap · ${c.name}` : c.name}</h3></a>
          <p data-price>${money(CAP_PRICE)}</p>
          <button class="btn ghost" type="button" data-add="${k}">Add to bag</button>
        </div>
      </article>`;
    });
    const extraCards = grid.dataset.scope === "all" ? Object.entries(EXTRAS).map(([id, x]) => `<article class="shop-card" data-group="${x.group}">
        <a class="shop-media" href="item.html?p=${id}">
          <img class="on-model" src="${x.img}" width="700" height="933" loading="lazy" alt="${esc(x.name)}">
          ${x.soldOut ? `<span class="shop-tag">Sold out</span>` : ""}
        </a>
        <div class="shop-body">
          <a href="item.html?p=${id}"><h3>${esc(x.name)}</h3></a>
          <p>${money(x.price)}</p>
          ${x.soldOut
            ? `<form class="notify" novalidate><button class="btn ghost notify-open" type="button">Notify me</button><div class="notify-row" hidden><label class="sr-only" for="n-${id}">Email for restock alert</label><input id="n-${id}" type="email" inputmode="email" autocomplete="email" placeholder="you@email.com" maxlength="254"><button class="btn" type="submit">Notify me</button></div><p class="form-msg" role="status" aria-live="polite"></p></form>`
            : x.sizes
              ? `<label class="sr-only" for="sz-${id}">Choose a size to add the ${esc(x.short)} to your bag</label><select id="sz-${id}" class="btn ghost size-add" data-size-add="${id}"><option value="" selected disabled>Add to bag</option>${x.sizes.map(z => `<option value="${z}">Size ${z}</option>`).join("")}</select>`
              : `<button class="btn ghost" type="button" data-add="${id}">Add to bag</button>`}
        </div>
      </article>`) : [];
    grid.innerHTML = capCards.concat(extraCards).join("");
    grid.querySelectorAll("i[data-hex]").forEach(el => { el.style.background = el.dataset.hex; });

    bindNotify(grid);

    const chips = document.querySelectorAll(".chip");
    const applyFilter = (f) => {
      chips.forEach(c => c.setAttribute("aria-pressed", String(c.dataset.filter === f)));
      grid.querySelectorAll(".shop-card").forEach(card => { card.hidden = f !== "all" && card.dataset.group !== f; });
    };
    chips.forEach(c => c.addEventListener("click", () => applyFilter(c.dataset.filter)));
    const HASH_FILTER = { "#skull-caps": "skull", "#hats": "hats", "#tees": "tees" };
    const fromHash = () => { if (HASH_FILTER[location.hash]) applyFilter(HASH_FILTER[location.hash]); };
    fromHash();
    addEventListener("hashchange", fromHash);
  };

  /* ---------- Cart ---------- */
  const priceOf = (id) => EXTRAS[baseOf(id)] ? EXTRAS[baseOf(id)].price : CAP_PRICE;
  const nameOf = (id) => EXTRAS[baseOf(id)] ? EXTRAS[baseOf(id)].name : `Skull Cap · ${COLORS[id].name}`;
  const imgOf = (id) => EXTRAS[baseOf(id)] ? EXTRAS[baseOf(id)].img : COLORS[id].thumb;
  const subOf = (id) => sizeOf(id) ? `Size ${sizeOf(id)}` : EXTRAS[id] ? "One size" : "Reversible · one size";
  const save = () => store.set("ruak-cart", cart);
  const count = () => cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = () => cart.reduce((s, l) => s + priceOf(l.id) * l.qty, 0);

  const add = (id, btn) => {
    if (btn) { btn.setAttribute("aria-busy", "true"); }
    const l = cart.find(x => x.id === id);
    if (l) l.qty = Math.min(l.qty + 1, 10); else cart.push({ id, qty: 1 });
    save();
    setTimeout(() => {
      if (btn) btn.removeAttribute("aria-busy");
      renderCart();
      openDrawer();
    }, 220);
  };

  const renderCart = () => {
    const n = count();
    $("bagCount").textContent = n;
    $("bagCount").dataset.n = n;
    $("bagBtn").setAttribute("aria-label", `Open bag, ${n} item${n === 1 ? "" : "s"}`);
    $("drawerCount").textContent = n ? `(${n})` : "";

    const p = PRESETS[preset];
    const sub = subtotal();

    // Free shipping meter (threshold preset) or banner (launch preset)
    const meter = $("shipMeter");
    if (p.meter && n) {
      const left = FREE_SHIP_AT - sub;
      meter.hidden = false;
      meter.classList.toggle("done", left <= 0);
      $("shipText").innerHTML = left <= 0 ? "You've unlocked <b>free domestic shipping</b>." : `You're <b>${money(left)}</b> from free shipping. One more cap does it.`;
      $("shipBar").style.width = Math.min(100, sub / FREE_SHIP_AT * 100) + "%";
    } else if (preset === "launch24" && n) {
      meter.hidden = false;
      meter.classList.add("done");
      $("shipText").innerHTML = "Launch window: <b>free domestic shipping</b> on this order.";
      $("shipBar").style.width = "100%";
    } else {
      meter.hidden = true;
    }

    const body = $("drawerBody");
    if (!n) {
      body.innerHTML = `<div class="empty"><p>Your bag is empty.</p><span>Start with True Black, our best seller.</span></div>`;
    } else {
      body.innerHTML = cart.map(l => `
        <div class="line">
          <img src="${imgOf(l.id)}" alt="" width="76" height="76">
          <div>
            <h3>${nameOf(l.id)}</h3>
            <div class="sub">${subOf(l.id)}</div>
            <div class="qty" role="group" aria-label="Quantity for ${nameOf(l.id)}">
              <button type="button" data-dec="${l.id}" aria-label="Decrease">−</button>
              <output aria-live="polite">${l.qty}</output>
              <button type="button" data-inc="${l.id}" aria-label="Increase">+</button>
            </div>
          </div>
          <div class="amt">${money(priceOf(l.id) * l.qty)}<br><button class="remove" type="button" data-rm="${l.id}">Remove</button></div>
        </div>`).join("");
    }

    // Upsell: colors not in the bag, then the performance cap
    const inBag = new Set(cart.map(l => l.id));
    const ups = ORDER.filter(k => !inBag.has(k) && k !== color).slice(0, 2);
    if (!inBag.has("perf")) ups.push("perf");
    const upTitle = p.meter && sub < FREE_SHIP_AT && n ? "Add one to ship free" : "Pairs well";
    body.insertAdjacentHTML("beforeend", `
      <div class="upsell">
        <h3>${upTitle}</h3>
        <div class="upsell-row">${ups.slice(0, 3).map(id => `
          <button class="up-item" type="button" data-add="${id}">
            <img src="${imgOf(id)}" alt="" loading="lazy" width="140" height="140">
            <span><b>${EXTRAS[id] ? EXTRAS[id].short : COLORS[id].name}</b><em>${money(priceOf(id))} · Add</em></span>
          </button>`).join("")}
        </div>
      </div>`);

    // Totals
    const foot = $("drawerFoot");
    if (!n) { foot.innerHTML = ""; return; }
    const disc = p.discount ? Math.round(sub * p.discount * 100) / 100 : 0;
    const ship = p.ship ? p.ship(sub) : { cost: null, label: "Calculated at checkout" };
    const total = sub - disc + (ship.cost || 0);
    foot.innerHTML = `
      <div class="sum-row"><span>Subtotal</span><span>${money(sub)}</span></div>
      ${disc ? `<div class="sum-row"><span>Weekend 10% off</span><span class="disc">−${money(disc)}</span></div>` : ""}
      ${p.code ? `<div class="sum-row"><span>Code ${esc(p.code)}</span><span class="disc">Applied</span></div>` : ""}
      <div class="sum-row"><span>Shipping</span><span class="${ship.cost === 0 ? "free" : ""}">${ship.label}</span></div>
      <div class="sum-row total"><span>${ship.cost === null ? "Estimated total" : "Total"}</span><span>${money(total)}</span></div>
      <button class="btn" type="button" data-checkout>Secure checkout <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm2 0h6V7a3 3 0 0 0-6 0Z"/></svg></button>
      <button class="btn shop" type="button" data-checkout aria-label="Checkout with Shop Pay"><b>shop</b><span>Pay</span></button>
      <p class="fund-mini">$${count()} of this order goes to the Ruak Fund.</p>`;
  };

  /* ---------- Drawer ---------- */
  let lastFocus = null;
  const openDrawer = () => {
    lastFocus = document.activeElement;
    $("drawer").classList.add("show");
    $("drawer").setAttribute("aria-hidden", "false");
    $("scrim").classList.add("show");
    document.body.style.overflow = "hidden";
    $("closeDrawer").focus();
  };
  const closeDrawer = () => {
    $("drawer").classList.remove("show");
    $("drawer").setAttribute("aria-hidden", "true");
    $("scrim").classList.remove("show");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  const bindCart = () => {
    $("bagBtn").addEventListener("click", openDrawer);
    $("closeDrawer").addEventListener("click", closeDrawer);
    $("scrim").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (!$("drawer").classList.contains("show")) return;
      if (e.key === "Escape") closeDrawer();
      if (e.key === "Tab") {
        const f = [...$("drawer").querySelectorAll("button, a[href], input")].filter(el => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    if (IS_PDP) {
      $("addBtn").addEventListener("click", (e) => add(color, e.currentTarget));
      $("stickyAdd").addEventListener("click", (e) => add(color, e.currentTarget));
      $("shopPayBtn").addEventListener("click", () => toast("Concept: Shop Pay opens Shopify's express checkout in this same tab."));
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-add]");
      if (a) { add(a.dataset.add, a.classList.contains("btn") ? a : null); return; }
      const inc = e.target.closest("[data-inc]");
      const dec = e.target.closest("[data-dec]");
      const rm = e.target.closest("[data-rm]");
      if (inc || dec || rm) {
        const id = (inc || dec || rm).dataset.inc || (inc || dec || rm).dataset.dec || (inc || dec || rm).dataset.rm;
        const l = cart.find(x => x.id === id);
        if (!l) return;
        if (inc) l.qty = Math.min(l.qty + 1, 10);
        if (dec) l.qty -= 1;
        if (rm || l.qty <= 0) cart = cart.filter(x => x.id !== id);
        save();
        renderCart();
        return;
      }
      if (e.target.closest("[data-checkout]")) {
        toast("Concept: checkout opens Shopify in this same tab, with Shop Pay and installments.");
      }
    });
  };

  /* ---------- Waitlist ---------- */
  const bindWaitlist = () => {
    const form = $("wlForm"), input = $("wlEmail"), msg = $("wlMsg");
    const valid = validEmail;
    input.addEventListener("input", () => { input.removeAttribute("aria-invalid"); msg.textContent = ""; msg.className = "form-msg"; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim().replace(/\s+/g, "");
      if (!v) { input.setAttribute("aria-invalid", "true"); msg.className = "form-msg err"; msg.textContent = "Add your email so we can tell you when the next drop opens."; input.focus(); return; }
      if (!valid(v)) { input.setAttribute("aria-invalid", "true"); msg.className = "form-msg err"; msg.textContent = "That email looks off. Check for a typo, like a missing dot or @."; input.focus(); return; }
      const btn = form.querySelector("button");
      btn.setAttribute("aria-busy", "true");
      btn.textContent = "Adding…";
      setTimeout(() => {
        btn.removeAttribute("aria-busy");
        btn.textContent = "You're on the list";
        btn.disabled = true;
        input.disabled = true;
        msg.className = "form-msg ok";
        msg.textContent = "You're in. First access lands in your inbox before the next drop goes public.";
      }, 500);
    });
  };

  /* ---------- Misc ---------- */
  const bindChrome = () => {
    const header = $("header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 4);
    addEventListener("scroll", onScroll, { passive: true });
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { if (HAS_GALLERY) driveGallery(); ticking = false; });
    }, { passive: true });
    onScroll();

    const nav = $("nav"), menuBtn = $("menuBtn"), menuPath = menuBtn.querySelector("path");
    const setMenu = (open) => {
      if (open) {
        // The header's backdrop blur makes it the containing block for the fixed menu,
        // so position from the header's own box and size to the visible viewport.
        const hb = $("header").getBoundingClientRect();
        nav.style.top = hb.height + "px";
        nav.style.height = Math.max(0, innerHeight - hb.bottom) + "px";
      }
      nav.classList.toggle("open", open);
      document.documentElement.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
      menuPath.setAttribute("d", open ? "M6 6l12 12M18 6 6 18" : "M3 7h18M3 12h18M3 17h18");
    };
    menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
    matchMedia("(min-width: 861px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

    if (HAS_GALLERY) {
    $("gallery").addEventListener("scroll", () => requestAnimationFrame(updateCount), { passive: true });
    $("gPrev").addEventListener("click", () => stepGallery(-1));
    $("gNext").addEventListener("click", () => stepGallery(1));
    $("gallery").addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); stepGallery(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stepGallery(-1); }
    });
    addEventListener("resize", () => { updateCount(); pinGallery(); }, { passive: true });
    }

    if ("IntersectionObserver" in window) {
      // Bar slides up once the main Add to bag button leaves the screen, and hides while it is visible.
      if (HAS_GALLERY && !(ITEM_KEY && EXTRAS[ITEM_KEY].soldOut)) {
        const sticky = $("stickyBuy");
        new IntersectionObserver(([e]) => sticky.classList.toggle("show", !e.isIntersecting)).observe($("addBtn"));
      }
      document.querySelectorAll(".story, .hero").forEach(watchVideos);

      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
    }
  };

  document.documentElement.classList.replace("no-js", "js");
  if (params.get("demo") === "0") $("dock").hidden = true;
  buildCreatorDock();
  buildDock();
  bindCart();
  bindWaitlist();
  bindChrome();
  renderWorn();
  renderShopGrid();
  bindSwipeDots();
  renderStories();
  document.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-size-add]");
    if (!sel || !sel.value) return;
    add(`${sel.dataset.sizeAdd}:${sel.value}`, null);
    sel.value = "";
  });
  if (ITEM_KEY) renderItem();
  if (IS_PDP) {
    renderCreatorCard();
    bindSwatches();
    bindQuickBuy();
    setColor(color);
  }
  renderPromo();
})();
