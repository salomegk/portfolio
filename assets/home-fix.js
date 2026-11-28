// Homepage fixes for the saved Framer page (index.html).
// Framer's scripts can rebuild parts of the page after it loads, so these
// changes are re-applied whenever the page changes.
(function () {
  var CAL = "https://cal.com/salomekatunzi/intro";
  var LINKEDIN = "https://www.linkedin.com/in/salome-katunzi-ab908a412/";
  var FRAMER = "https://www.framer.com/@salomek/";
  var ROUTES = { home: "./", about: "#about", projects: "projects.html", contact: "contact.html", contacts: "contact.html" };

  function text(a) { return a.textContent.trim().toLowerCase(); }
  function ext(a, url) { a.setAttribute("href", url); a.target = "_blank"; a.rel = "noopener"; }
  function hideUp(a) {
    var el = a;
    while (el.parentElement && el.parentElement.children.length === 1 && el.parentElement.id !== "main") el = el.parentElement;
    el.style.display = "none";
  }

  function fix() {
    var about = document.querySelector('[data-framer-name="About"]');
    if (about && about.id !== "about") about.id = "about";

    var bar = document.getElementById("__framer-editorbar");
    if (bar) bar.remove();

    document.querySelectorAll("a").forEach(function (a) {
      var t = text(a), h = a.getAttribute("href") || "";
      if (/schedule a call/.test(t)) {
        if (h !== CAL) { ext(a, CAL); a.setAttribute("data-sk", "cta"); }
      } else if (t === "blog" || t === "instagram" || /\/blog$/.test(h)) {
        if (a.dataset.skHidden !== "1") { hideUp(a); a.dataset.skHidden = "1"; }
      } else if (t === "linkedin") {
        if (h !== LINKEDIN) { ext(a, LINKEDIN); a.textContent = "LinkedIn"; }
      } else if (t === "facebook" || t === "framer") {
        if (h !== FRAMER) { ext(a, FRAMER); a.textContent = "Framer"; }
      } else if (ROUTES.hasOwnProperty(t)) {
        if (h !== ROUTES[t]) { a.setAttribute("href", ROUTES[t]); a.removeAttribute("target"); }
      }
    });
  }

  // Close Framer's menu if the clicked link is inside it.
  function closeMenu(a) {
    var nav = a.closest('[data-framer-name*="Desktop"],[data-framer-name*="Tablet"],[data-framer-name*="Phone"],[data-framer-name*="Mobile"]');
    if (!nav || /closed/i.test(nav.getAttribute("data-framer-name") || "")) return;
    var icon = nav.querySelector('[data-framer-name="Icon"]');
    if (!icon) return;
    ["pointerdown", "pointerup", "click"].forEach(function (type) {
      icon.dispatchEvent(new (type === "click" ? MouseEvent : PointerEvent)(type, { bubbles: true, cancelable: true, isPrimary: true }));
    });
  }

  // Handle Home / About / Projects / Contact ourselves, before Framer's router sees the click.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    var t = text(a);
    if (!ROUTES.hasOwnProperty(t)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (t === "projects" || t === "contact" || t === "contacts") { window.location.href = ROUTES[t]; return; }
    closeMenu(a);
    setTimeout(function () {
      if (t === "home") {
        history.replaceState(null, "", "./");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        var el = document.getElementById("about");
        history.replaceState(null, "", "#about");
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20, behavior: "smooth" });
      }
    }, 50);
  }, true);

  // Arriving from another page with #about
  function jumpToHash() {
    if (location.hash === "#about") {
      var el = document.getElementById("about");
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20 });
    }
  }

  fix();
  document.addEventListener("DOMContentLoaded", fix);
  window.addEventListener("load", function () { fix(); setTimeout(jumpToHash, 300); });
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
})();
