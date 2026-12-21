// Portfolio interactions: panels that tilt flat as they scroll in, the email slider, and the voice tour.
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Phone menu: the nav links fold into a dropdown under 640px. */
  const nav = document.querySelector(".nav"), menu = nav && nav.querySelector(".menu");
  if (menu) {
    const set = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
    menu.addEventListener("click", () => set(!nav.classList.contains("open")));
    nav.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => set(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); menu.focus(); } });
    document.addEventListener("click", (e) => { if (!nav.contains(e.target)) set(false); });
  }

  /* Tilt: panels start leaned back and flatten as they rise into view. */
  const tilts = [...document.querySelectorAll("[data-tilt]")];
  const applyTilt = () => {
    const vh = innerHeight;
    for (const el of tilts) {
      const r = el.getBoundingClientRect();
      if (r.top > vh || r.bottom < 0) continue;
      const strong = el.dataset.tilt === "strong";
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * (strong ? 0.9 : 0.75))));
      const e = 1 - Math.pow(1 - p, 3);
      const angle = (strong ? 26 : 12) * (1 - e);
      const scale = (strong ? 0.86 : 0.94) + (strong ? 0.14 : 0.06) * e;
      el.style.transform = `perspective(1600px) rotateX(${angle.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    }
  };
  const phone = matchMedia("(max-width: 700px)");
  if (!reduce && tilts.length && !phone.matches) {
    let ticking = false;
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { applyTilt(); ticking = false; }); } }, { passive: true });
    addEventListener("resize", applyTilt, { passive: true });
    applyTilt();
  }

  /* Email slider: the card nearest the center is the focused one. */
  const track = document.getElementById("track");
  if (track) {
    const cards = [...track.children];
    const idx = document.getElementById("eIdx");
    let current = 0;
    const update = () => {
      const mid = track.getBoundingClientRect().left + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bestD) { bestD = d; best = i; } });
      current = best;
      cards.forEach((c, i) => c.classList.toggle("on", i === best));
      idx.textContent = String(best + 1).padStart(2, "0");
    };
    const go = (i) => {
      const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
      track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    };
    let t = false;
    track.addEventListener("scroll", () => { if (!t) { t = true; requestAnimationFrame(() => { update(); t = false; }); } }, { passive: true });
    document.querySelectorAll(".arrow").forEach(b => b.addEventListener("click", () => go(current + Number(b.dataset.dir))));
    track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); } });
    addEventListener("resize", update, { passive: true });
    requestAnimationFrame(() => { track.scrollLeft = 0; update(); });

    // Live emails render at phone width, then scale down to the frame. The frame scrolls, not the email.
    const fit = (f) => {
      const box = f.parentElement, scale = box.parentElement.clientWidth / 390;
      let h = 844;
      try { const d = f.contentDocument; if (d && d.body) h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight); } catch (e) {}
      f.style.height = h + "px";
      f.style.transform = `scale(${scale})`;
      box.style.height = Math.ceil(h * scale) + "px";
    };
    const lives = [...track.querySelectorAll(".live iframe")];
    lives.forEach(f => {
      f.addEventListener("load", () => {
        try { const st = f.contentDocument.createElement("style"); st.textContent = "html,body{overflow:hidden!important;scrollbar-width:none}"; f.contentDocument.head.appendChild(st); } catch (e) {}
        fit(f);
        try { new f.contentWindow.ResizeObserver(() => fit(f)).observe(f.contentDocument.body); } catch (e) {}
      });
      fit(f);
    });
    addEventListener("resize", () => lives.forEach(fit), { passive: true });

    // The centered email slowly scrolls itself, top to bottom, then starts over.
    // Touching, wheeling or dragging it hands control to the reader; it resumes after a few idle seconds.
    if (!reduce) {
      let last = 0, pausedUntil = 0, holdUntil = 0, mine = false;
      const SPEED = 80; // px per second
      const hands = (e) => { if (e.currentTarget.closest(".card.on")) pausedUntil = performance.now() + 4500; };
      track.querySelectorAll(".screen").forEach(sc => {
        ["pointerdown", "wheel", "touchstart", "keydown"].forEach(ev => sc.addEventListener(ev, hands, { passive: true }));
        sc.addEventListener("scroll", (e) => { if (!mine) hands(e); }, { passive: true });
      });
      let inView = false;
      if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.1 }).observe(track);
      const tick = (t) => {
        const dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
        last = t;
        const sc = cards[current] && cards[current].querySelector(".screen");
        if (sc && inView && !document.hidden && t > pausedUntil && t > holdUntil) {
          const max = sc.scrollHeight - sc.clientHeight;
          if (max > 0) {
            mine = true;
            if (sc.scrollTop >= max - 1) { holdUntil = t + 3000; setTimeout(() => { mine = true; sc._pos = 0; sc.scrollTo({ top: 0, behavior: "smooth" }); setTimeout(() => { mine = false; }, 900); }, 1800); }
            else {
              // Browsers round scrollTop to whole pixels, so keep the exact position separately.
              if (Math.abs((sc._pos ?? 0) - sc.scrollTop) > 2) sc._pos = sc.scrollTop;
              sc._pos = Math.min(max, (sc._pos ?? sc.scrollTop) + SPEED * dt);
              sc.scrollTop = sc._pos;
            }
            requestAnimationFrame(() => { mine = false; });
          }
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      // Each newly centered email starts from its top.
      let lastCurrent = current;
      track.addEventListener("scroll", () => {
        if (current !== lastCurrent) {
          const sc = cards[current].querySelector(".screen");
          if (sc) { mine = true; sc.scrollTop = 0; sc._pos = 0; requestAnimationFrame(() => { mine = false; }); }
          holdUntil = performance.now() + 250;
          lastCurrent = current;
        }
      }, { passive: true });
    }
  }

  /* Silent loops (hero footage, race card) play while on screen and pause off screen.
     Played from script because some phones skip the autoplay attribute. Low Power Mode on iPhone
     blocks all video autoplay; the poster frame shows instead. */
  const loops = [...document.querySelectorAll("video.loop")];
  if (loops.length) {
    if (reduce) loops.forEach(v => { v.removeAttribute("autoplay"); v.pause(); });
    else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
      }), { threshold: 0.15 });
      loops.forEach(v => { v.muted = true; v.setAttribute("playsinline", ""); io.observe(v); });
    }
  }

  /* Race film: a silent loop plays in the card; tapping swaps in the real video with sound. */
  document.querySelectorAll(".film-play").forEach((btn) => {
    const loop = btn.querySelector("video");
    if (loop && reduce) { loop.removeAttribute("autoplay"); loop.pause(); }
    btn.addEventListener("click", () => {
      const id = btn.dataset.yt;
      if (!/^[\w-]{11}$/.test(id)) return;
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      f.title = "Hyde Park Blast race film";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      btn.replaceWith(f);
    });
  });

  /* Voice tour: one clip per section, always matching what's on screen.
     - Nothing plays until the reader taps.
     - Switches only after the reader stops scrolling for a moment, so fast scrolls don't fire clips.
     - A section plays its clip once, in either scroll direction; heard sections stay quiet unless replayed.
     - Sections without a clip (What I do) are quiet: entering one stops the voice.
     - A pause is respected until the reader taps play again. The race film and hidden tabs pause it too. */
  const player = document.getElementById("player");
  if (player) {
    const clips = JSON.parse(player.dataset.clips || "[]").map(([id, section, label, src]) => ({ id, section, label, src, played: false }));
    const order = JSON.parse(player.dataset.sections || "[]");
    const clipFor = (sec) => clips.find(c => c.section === sec) || null;
    const audio = new Audio();
    audio.preload = "auto";
    const bars = [...player.querySelectorAll(".wave i")];
    const time = player.querySelector(".time");
    const now = player.querySelector(".now");
    const playBtn = player.querySelector(".play");
    const nextBtn = player.querySelector(".next");
    const listen = document.querySelector("[data-listen]");
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    let on = false, userPaused = false, current = null, fadeTimer = null, settle = null;

    const activeSection = () => {
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) return order[order.length - 1];
      let pick = order[0];
      for (const id of order) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) pick = id;
      }
      return pick;
    };
    const setUI = () => {
      const playing = !audio.paused;
      player.classList.toggle("playing", playing);
      playBtn.setAttribute("aria-label", playing ? "Pause the tour" : "Play the tour");
      if (current) now.textContent = current.label;
      nextBtn.hidden = !on || !nextClip();
    };
    const stopNow = () => { clearInterval(fadeTimer); audio.pause(); audio.volume = 1; };
    const fadeOut = (then) => {
      clearInterval(fadeTimer);
      if (audio.paused) { then && then(); return; }
      fadeTimer = setInterval(() => {
        audio.volume = Math.max(0, audio.volume - 0.2);
        if (audio.volume <= 0.01) { stopNow(); then && then(); setUI(); }
      }, 40);
    };
    const start = (clip) => {
      stopNow();
      current = clip;
      clip.played = true;
      audio.src = clip.src;
      audio.currentTime = 0;
      audio.play().catch(() => {});
      setUI();
    };
    const nextClip = () => {
      const from = order.indexOf(current ? current.section : activeSection());
      return clips.find(c => order.indexOf(c.section) > from) || null;
    };
    // Bring the tour in line with the section on screen.
    const sync = () => {
      if (!on || userPaused) return;
      const clip = clipFor(activeSection());
      if (clip && clip === current && !audio.paused) return;
      if (!clip) { fadeOut(); return; }
      if (clip.played) { if (clip !== current) fadeOut(); return; }
      fadeOut(() => start(clip));
    };

    // Show the controls only if the first clip loads.
    const probe = new Audio();
    probe.preload = "metadata";
    probe.addEventListener("loadedmetadata", () => { player.hidden = false; if (listen) listen.hidden = false; time.textContent = ""; });
    if (clips.length) probe.src = clips[0].src;

    audio.addEventListener("timeupdate", () => {
      const d = audio.duration || 1, t = audio.currentTime;
      time.textContent = fmt(Math.max(0, d - t));
      const done = Math.round((t / d) * bars.length);
      bars.forEach((b, i) => b.classList.toggle("done", i < done));
    });
    audio.addEventListener("play", setUI);
    audio.addEventListener("pause", setUI);
    audio.addEventListener("ended", () => { bars.forEach(b => b.classList.add("done")); time.textContent = "0:00"; setUI(); });

    const playHere = () => {
      on = true; userPaused = false;
      player.classList.add("started");
      let clip = clipFor(activeSection());
      if (!clip) {
        clip = nextClip();
        if (clip) { const el = document.getElementById(clip.section); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
      }
      if (!clip) return;
      if (clip === current && audio.paused && audio.currentTime > 0 && !audio.ended) { audio.volume = 1; audio.play().catch(() => {}); }
      else start(clip);
      showPlayer();
    };
    playBtn.addEventListener("click", () => {
      if (on && !audio.paused) { userPaused = true; stopNow(); setUI(); return; }
      playHere();
    });
    if (listen) listen.addEventListener("click", playHere);
    nextBtn.addEventListener("click", () => {
      const clip = nextClip();
      if (!clip) return;
      userPaused = false;
      const el = document.getElementById(clip.section);
      if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      fadeOut(() => start(clip));
    });
    // The race film has its own sound, so it pauses the tour.
    document.querySelectorAll(".film-play").forEach(b => b.addEventListener("click", () => { if (on) { userPaused = true; stopNow(); setUI(); } }));
    document.addEventListener("visibilitychange", () => { if (document.hidden && !audio.paused) { userPaused = true; stopNow(); setUI(); } });

    addEventListener("scroll", () => {
      showPlayer();
      clearTimeout(settle);
      settle = setTimeout(sync, 450);
    }, { passive: true });

    // The hero already has "Tap to listen", so the floating player waits until that button is gone.
    const anchor = listen || document.getElementById("hero");
    function showPlayer() { player.classList.toggle("show", on || (anchor && anchor.getBoundingClientRect().bottom < 0)); }
    showPlayer();
  }
})();
