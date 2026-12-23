/* Runs before first paint: play the intro once per visit, never for reduced motion. */
try {
  if (sessionStorage.getItem('edw-intro') || matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.dataset.intro = 'skip';
  else sessionStorage.setItem('edw-intro', '1');
} catch (e) { document.documentElement.dataset.intro = 'skip'; }
