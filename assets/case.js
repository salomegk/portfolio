// Case study tabs. Clicking a tab swaps the text in the left panel only.
// The images on the right are always all shown; scrolling never changes the tab.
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
    if (fromClick && history.replaceState) history.replaceState(null, "", "#" + steps[i].id);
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
