// Lenis smooth scrolling for every page.
// Needs assets/vendor/lenis.min.js loaded first. Exposes window.lenis.
(function () {
  if (!window.Lenis) return;
  // Respect visitors who ask their device for less motion
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // The saved homepage already carries Lenis classes from Framer; start clean.
  var root = document.documentElement;
  Array.prototype.slice.call(root.classList).forEach(function (c) {
    if (c === "lenis" || c.indexOf("lenis-") === 0) root.classList.remove(c);
  });

  var lenis = new Lenis({
    autoRaf: true,     // Lenis runs its own animation loop
    lerp: 0.1,         // smoothness: lower is smoother and slower
    wheelMultiplier: 1,
    smoothWheel: true,
    anchors: true      // same-page #links scroll smoothly too
  });
  window.lenis = lenis;

  // Let text areas and open menus scroll on their own
  document.querySelectorAll("textarea, select").forEach(function (el) {
    el.setAttribute("data-lenis-prevent", "");
  });
})();
