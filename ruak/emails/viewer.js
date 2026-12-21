// Sizes each preview to its email's full height so nothing scrolls inside a frame,
// and highlights the email being viewed in the list.
(() => {
  const fit = (f) => {
    try {
      const d = f.contentDocument;
      if (d && d.documentElement) f.style.height = d.documentElement.scrollHeight + "px";
    } catch (e) { /* cross-origin: keep the default height */ }
  };
  document.querySelectorAll("iframe[data-fit]").forEach((f) => {
    f.addEventListener("load", () => {
      fit(f);
      try {
        const RO = f.contentWindow.ResizeObserver;
        if (RO) new RO(() => fit(f)).observe(f.contentDocument.body);
      } catch (e) { /* ignore */ }
      setTimeout(() => fit(f), 600);
    });
  });
  const mark = () => {
    const id = location.hash.slice(1) || (document.querySelector(".email") || {}).id;
    document.querySelectorAll(".nav-item").forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      if (on && innerWidth <= 900) a.scrollIntoView({ block: "nearest", inline: "center" });
    });
    const sec = document.getElementById(id);
    if (sec) sec.querySelectorAll("iframe[data-fit]").forEach(fit);
  };
  addEventListener("hashchange", mark);
  addEventListener("resize", () => document.querySelectorAll("iframe[data-fit]").forEach(fit));
  mark();
})();
