// Case study tabs: the left panel shows the copy for whichever step is in view,
// and clicking a tab scrolls the images to that step.
(function () {
  var root = document.querySelector(".cs");
  if (!root) return;
  document.documentElement.classList.add("js");

  var steps = Array.prototype.slice.call(root.querySelectorAll(".cs-step"));
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".cs-tab"));
  var copy = root.querySelector(".cs-copy");

  // Copy each step's text into the fixed left panel (the text lives once, in the step)
  var panels = steps.map(function (step) {
    var t = step.querySelector(".cs-text").cloneNode(true);
    t.removeAttribute("id");
    t.setAttribute("aria-hidden", "true");
    copy.appendChild(t);
    return t;
  });

  var current = -1;
  function activate(i) {
    if (i === current) return;
    current = i;
    tabs.forEach(function (tab, k) {
      tab.setAttribute("aria-selected", k === i ? "true" : "false");
      tab.tabIndex = k === i ? 0 : -1;
    });
    panels.forEach(function (p, k) {
      p.classList.toggle("on", k === i);
      p.setAttribute("aria-hidden", k === i ? "false" : "true");
    });
    var t = tabs[i];
    if (t && t.scrollIntoView && window.matchMedia("(max-width:899.98px)").matches) {
      t.parentElement.scrollTo({ left: t.offsetLeft - 24, behavior: "smooth" });
    }
  }

  function goTo(i) {
    var el = steps[i];
    var mobile = window.matchMedia("(max-width:899.98px)").matches;
    var offset = mobile ? -140 : -100;
    if (window.lenis) window.lenis.scrollTo(el, { offset: offset, duration: 1.1 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
    activate(i);
    if (history.replaceState) history.replaceState(null, "", "#" + el.id);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { goTo(i); });
    tab.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      var j = (i + n + tabs.length) % tabs.length;
      tabs[j].focus();
      goTo(j);
    });
  });

  // Whichever step crosses the middle of the screen is the active one
  function pick() {
    var mid = window.innerHeight * 0.45, best = 0;
    steps.forEach(function (s, i) { if (s.getBoundingClientRect().top <= mid) best = i; });
    activate(best);
  }
  window.addEventListener("scroll", pick, { passive: true });
  window.addEventListener("resize", pick);

  // Open on the step named in the address (e.g. /insytical/#solution)
  var start = steps.findIndex(function (s) { return "#" + s.id === location.hash; });
  if (start > 0) setTimeout(function () { goTo(start); }, 300);
  pick();
})();
