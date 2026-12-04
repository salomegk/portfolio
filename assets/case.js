// Case study tabs. Clicking a tab swaps the text in the left panel and the
// images on the right. Scrolling never changes the tab.
(function () {
  var root = document.querySelector(".cs");
  if (!root) return;
  document.documentElement.classList.add("js");

  var steps = Array.prototype.slice.call(root.querySelectorAll(".cs-step"));
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".cs-tab"));
  var copy = root.querySelector(".cs-copy");

  // Copy each step's text into the left panel (the text lives once, in the step)
  var panels = steps.map(function (step) {
    var t = step.querySelector(".cs-text").cloneNode(true);
    copy.appendChild(t);
    return t;
  });

  var current = -1;
  function activate(i, fromClick) {
    if (i === current) return;
    current = i;
    tabs.forEach(function (tab, k) {
      tab.setAttribute("aria-selected", k === i ? "true" : "false");
      tab.tabIndex = k === i ? 0 : -1;
    });
    panels.forEach(function (p, k) { p.classList.toggle("on", k === i); });
    steps.forEach(function (s, k) { s.classList.toggle("on", k === i); });
    if (window.lenis) window.lenis.resize();
    if (!fromClick) return;
    if (history.replaceState) history.replaceState(null, "", "#" + steps[i].id);
    // If the reader has scrolled down, bring the new section's first image back into view
    var top = root.getBoundingClientRect().top + window.scrollY - 20;
    if (window.scrollY > top) {
      if (window.lenis) window.lenis.scrollTo(top, { duration: 0.9 });
      else window.scrollTo({ top: top, behavior: "smooth" });
    }
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activate(i, true); });
    tab.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      var j = (i + n + tabs.length) % tabs.length;
      tabs[j].focus();
      activate(j, true);
    });
  });

  // Open on the tab named in the address (e.g. /insytical/#solution)
  var start = steps.findIndex(function (s) { return "#" + s.id === location.hash; });
  activate(start > 0 ? start : 0, false);
})();
