const $ = i => document.getElementById(i), ids = ["welcome","source","cart","days","low"]; let y = 0;
const dark = d => { $('dk').ariaPressed = d; $('lt').ariaPressed = !d; document.body.classList.toggle('dk', d); };
const show = () => { const k = location.hash.slice(1), i = ids.indexOf(k); if (i >= 0 && !$('all').hidden) y = scrollY; $('all').hidden = i >= 0; $('one').hidden = i < 0; ids.forEach(x => $('e-' + x).hidden = x !== k);
  if (i >= 0) { const n = ids[i + 1]; $('next').href = '#' + (n || 'all'); $('next').textContent = n ? 'Next' : 'Done'; } document.body.classList.toggle('dk', i >= 0 && $('dk').ariaPressed === 'true'); scrollTo(0, i < 0 ? y : 0); };
$('dk').onclick = () => dark(true); $('lt').onclick = () => dark(false); addEventListener('hashchange', show); show();
