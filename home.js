// Portfolio interactions: panels that tilt flat as they scroll in, the email slider, and the voice tour.
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  if (!reduce && tilts.length) {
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
    requestAnimationFrame(() => { go(Math.min(1, cards.length - 1)); update(); });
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

  /* Voice tour: one clip per section. After one tap, each section's clip plays when the reader
     scrolls into it, so the voice never gets ahead of where they are. */
  const player = document.getElementById("player");
  if (player) {
    const clips = JSON.parse(player.dataset.clips || "[]").map(([id, section, label, src]) => ({ id, section, label, src, played: false }));
    const audio = new Audio();
    audio.preload = "auto";
    const bars = [...player.querySelectorAll(".wave i")];
    const time = player.querySelector(".time");
    const now = player.querySelector(".now");
    const playBtn = player.querySelector(".play");
    const nextBtn = player.querySelector(".next");
    const listen = document.querySelector("[data-listen]");
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    let on = false, current = null, fade = null;

    // The section the reader is in: the last one whose top has passed 45% of the screen.
    const sectionNow = () => {
      let pick = clips[0];
      for (const c of clips) {
        const el = document.getElementById(c.section);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) pick = c;
      }
      return pick;
    };
    const setUI = () => {
      player.classList.toggle("playing", !audio.paused);
      playBtn.setAttribute("aria-label", audio.paused ? "Play the tour" : "Pause the tour");
      if (current) now.textContent = current.label;
      const i = current ? clips.indexOf(current) : -1;
      nextBtn.hidden = !on || i >= clips.length - 1;
    };
    const start = (clip) => {
      clearInterval(fade);
      current = clip;
      clip.played = true;
      audio.src = clip.src;
      audio.volume = 1;
      audio.currentTime = 0;
      audio.play().catch(() => {});
      setUI();
    };
    const fadeTo = (clip) => {
      if (audio.paused) { start(clip); return; }
      clearInterval(fade);
      fade = setInterval(() => {
        audio.volume = Math.max(0, audio.volume - 0.15);
        if (audio.volume <= 0.01) { clearInterval(fade); start(clip); }
      }, 40);
    };
    // Clips load once the tour exists; show the controls only if the first one loads.
    const probe = new Audio();
    probe.preload = "metadata";
    probe.src = clips.length ? clips[0].src : "";
    probe.addEventListener("loadedmetadata", () => { player.hidden = false; if (listen) listen.hidden = false; time.textContent = ""; });

    audio.addEventListener("timeupdate", () => {
      const d = audio.duration || 1, t = audio.currentTime;
      time.textContent = fmt(Math.max(0, d - t));
      const done = Math.round((t / d) * bars.length);
      bars.forEach((b, i) => b.classList.toggle("done", i < done));
    });
    audio.addEventListener("play", setUI);
    audio.addEventListener("pause", setUI);
    audio.addEventListener("ended", () => { bars.forEach(b => b.classList.add("done")); time.textContent = "0:00"; setUI(); });

    const turnOn = () => {
      on = true;
      player.classList.add("started");
      const here = sectionNow();
      start(here);
      showPlayer();
    };
    playBtn.addEventListener("click", () => {
      if (!on) { turnOn(); return; }
      if (audio.paused) {
        const here = sectionNow();
        if (here !== current || audio.ended) start(here); else audio.play();
      } else { audio.pause(); }
    });
    nextBtn.addEventListener("click", () => {
      const i = clips.indexOf(current);
      const next = clips[i + 1];
      if (!next) return;
      const el = document.getElementById(next.section);
      if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      fadeTo(next);
    });
    if (listen) listen.addEventListener("click", turnOn);

    // Scrolling into a new section plays its clip once; scrolling back up never replays on its own.
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        showPlayer();
        if (!on || (audio.paused && !audio.ended && current && current.played && audio.currentTime > 0 && audio.currentTime < audio.duration)) return;
        const here = sectionNow();
        if (here !== current && !here.played && clips.indexOf(here) > clips.indexOf(current)) fadeTo(here);
      });
    }, { passive: true });

    // The hero already has "Tap to listen", so the floating player waits until that button is gone.
    const anchor = listen || document.querySelector(".hero-in");
    function showPlayer() { player.classList.toggle("show", on || (anchor && anchor.getBoundingClientRect().bottom < 0)); }
    showPlayer();
  }
})();
