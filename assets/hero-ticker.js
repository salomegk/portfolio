// Hero background: the two image columns scroll continuously,
// the left column upward and the right column downward.
(function () {
  var SPEED = 35; // pixels per second
  var GAP = 8;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setup(col, dir) {
    var ul = col && col.querySelector("ul");
    if (!ul) return null;
    var originals = Array.prototype.filter.call(ul.children, function (li) { return !li.dataset.skClone; });
    col.style.height = "100%";
    col.style.position = "relative";
    ul.style.position = "absolute";
    ul.style.top = "0";
    ul.style.left = "0";
    ul.style.right = "0";
    ul.style.transform = "none";
    ul.style.height = "auto";
    ul.style.maxHeight = "none";
    ul.style.gap = "0px";
    ul.style.willChange = "transform";
    originals.forEach(function (li) {
      li.style.transform = "none";
      li.style.marginBottom = GAP + "px";
      li.querySelectorAll("img").forEach(function (img) { img.loading = "eager"; });
    });
    var state = { col: col, ul: ul, originals: originals, dir: dir, anim: null };

    state.run = function () {
      // Remove old clones, measure one set, then add enough copies to fill the column twice.
      Array.prototype.slice.call(ul.children).forEach(function (li) { if (li.dataset.skClone) li.remove(); });
      if (state.anim) { state.anim.cancel(); state.anim = null; }
      var setH = ul.scrollHeight;
      var colH = col.clientHeight || window.innerHeight;
      if (!setH) return;
      var copies = Math.max(1, Math.ceil(colH / setH));
      if (colH < 50) colH = window.innerHeight;
      for (var c = 0; c < copies; c++) {
        originals.forEach(function (li) {
          var clone = li.cloneNode(true);
          clone.dataset.skClone = "1";
          clone.setAttribute("aria-hidden", "true");
          ul.appendChild(clone);
        });
      }
      if (reduce || !ul.animate) return;
      var from = dir === "up" ? 0 : -setH;
      var to = dir === "up" ? -setH : 0;
      state.anim = ul.animate(
        [{ transform: "translateY(" + from + "px)" }, { transform: "translateY(" + to + "px)" }],
        { duration: (setH / SPEED) * 1000, iterations: Infinity, easing: "linear" }
      );
    };
    return state;
  }

  var hero = document.querySelector('[data-framer-name="Images"]');
  if (!hero) return;
  hero.style.height = "100vh";
  var cols = [
    setup(hero.querySelector('[data-framer-name="Left"]'), "up"),
    setup(hero.querySelector('[data-framer-name="Right"]'), "down")
  ].filter(Boolean);

  function runAll() { cols.forEach(function (s) { s.run(); }); }
  runAll();
  window.addEventListener("load", runAll);
  var t;
  var lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return; // ignore mobile toolbar height changes
    lastW = window.innerWidth;
    clearTimeout(t);
    t = setTimeout(runAll, 200);
  });
})();

// "Exploring different forms of expression" cards: scroll right to left.
(function () {
  var SPEED = 40; // pixels per second
  var GAP = 16;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var box = document.querySelector(".framer-1g2rxxw");
  var ul = box && box.querySelector("ul");
  if (!ul) return;
  var originals = Array.prototype.slice.call(ul.children);
  ul.style.transform = "none";
  ul.style.width = "max-content";
  ul.style.maxWidth = "none";
  ul.style.flex = "none";
  ul.style.gap = "0px";
  ul.style.willChange = "transform";
  originals.forEach(function (li) {
    li.style.transform = "none";
    li.style.marginRight = GAP + "px";
  });
  var anim = null;
  function run() {
    Array.prototype.slice.call(ul.children).forEach(function (li) { if (li.dataset.skClone) li.remove(); });
    if (anim) { anim.cancel(); anim = null; }
    var setW = ul.scrollWidth;
    var boxW = box.clientWidth || window.innerWidth;
    if (!setW) return;
    var copies = Math.max(1, Math.ceil(boxW / setW));
    for (var c = 0; c < copies; c++) {
      originals.forEach(function (li) {
        var clone = li.cloneNode(true);
        clone.dataset.skClone = "1";
        clone.setAttribute("aria-hidden", "true");
        ul.appendChild(clone);
      });
    }
    if (reduce || !ul.animate) return;
    anim = ul.animate(
      [{ transform: "translateX(0px)" }, { transform: "translateX(" + -setW + "px)" }],
      { duration: (setW / SPEED) * 1000, iterations: Infinity, easing: "linear" }
    );
  }
  run();
  window.addEventListener("load", run);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  var t, lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    clearTimeout(t);
    t = setTimeout(run, 200);
  });
})();
