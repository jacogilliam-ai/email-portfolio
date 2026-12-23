// Each preview is a fixed screen that scrolls inside, like a real inbox or phone.
// The frame's scrollbar is hidden so it never narrows the email, and the list highlights the open email.
(() => {
  const HIDE = "html{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}";
  document.querySelectorAll("iframe[data-screen]").forEach((f) => {
    f.addEventListener("load", () => {
      try {
        const d = f.contentDocument, st = d.createElement("style");
        st.textContent = HIDE;
        d.head.appendChild(st);
      } catch (e) { /* cross-origin: leave as is */ }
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
  };
  addEventListener("hashchange", mark);
  mark();
})();
