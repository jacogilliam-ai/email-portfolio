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

  /* Voice tour: plays on tap, moves the page to each project as it's mentioned. */
  const player = document.getElementById("player");
  if (player) {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.src = player.dataset.src;
    const cues = JSON.parse(player.dataset.cues || "[]");
    const bars = [...player.querySelectorAll(".wave i")];
    const time = player.querySelector(".time");
    const playBtn = player.querySelector(".play");
    const listen = document.querySelector("[data-listen]");
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    let lastCue = -1, userScrolledAt = 0;
    audio.addEventListener("loadedmetadata", () => {
      player.hidden = false;
      if (listen) listen.hidden = false;
      time.textContent = fmt(audio.duration);
    });
    audio.addEventListener("error", () => { player.hidden = true; if (listen) listen.hidden = true; });
    const toggle = () => {
      if (audio.paused) { audio.play(); } else { audio.pause(); }
    };
    audio.addEventListener("play", () => { player.classList.add("playing", "started"); playBtn.setAttribute("aria-label", "Pause the tour"); });
    audio.addEventListener("pause", () => { player.classList.remove("playing"); playBtn.setAttribute("aria-label", "Play the tour"); });
    audio.addEventListener("ended", () => { lastCue = -1; time.textContent = fmt(audio.duration); bars.forEach(b => b.classList.remove("done")); });
    // A manual scroll pauses the auto-scrolling for a few seconds, so the tour never fights the reader.
    ["wheel", "touchmove", "keydown"].forEach(ev => addEventListener(ev, () => { userScrolledAt = Date.now(); }, { passive: true }));
    audio.addEventListener("timeupdate", () => {
      const t = audio.currentTime, d = audio.duration || 1;
      time.textContent = fmt(Math.max(0, d - t));
      const done = Math.round((t / d) * bars.length);
      bars.forEach((b, i) => b.classList.toggle("done", i < done));
      let i = -1;
      cues.forEach(([, at], n) => { if (t >= at) i = n; });
      if (i !== lastCue) {
        lastCue = i;
        const id = cues[i] && cues[i][0];
        if (id && id !== "top" && Date.now() - userScrolledAt > 4000) {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }
      }
    });
    playBtn.addEventListener("click", toggle);
    // The hero already has a "Tap to listen" button, so the floating player waits until the hero is behind you.
    const hero = document.querySelector(".hero-in");
    const showPlayer = () => player.classList.toggle("show", !audio.paused || (hero && hero.getBoundingClientRect().bottom < innerHeight * 0.4));
    addEventListener("scroll", showPlayer, { passive: true });
    audio.addEventListener("play", showPlayer);
    audio.addEventListener("pause", showPlayer);
    if (listen) listen.addEventListener("click", () => { if (audio.paused) audio.play(); });
  }
})();
