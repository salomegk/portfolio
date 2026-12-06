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

  // Our own full-screen menu. Framer's menu script doesn't run on this saved copy,
  // so the header's "Open" button opens this instead.
  var HEADER = ".framer-k0dvb2-container";
  var menu;
  function buildMenu() {
    var css = document.createElement("style");
    css.textContent =
      "#sk-menu{position:fixed;inset:0;z-index:2147483000;background:#030303;color:#fff;display:flex;flex-direction:column;" +
      "clip-path:inset(0 0 100% 0);transition:clip-path .7s cubic-bezier(.7,0,.2,1);visibility:hidden}" +
      "#sk-menu.open{clip-path:inset(0 0 0 0);visibility:visible}" +
      "#sk-menu .bar{height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 20px}" +
      "#sk-menu .lg{font-family:Gambarino,'Gambarino Placeholder',serif;font-size:30px;letter-spacing:-.03em}" +
      "#sk-menu button{background:none;border:0;color:#fff;cursor:pointer;display:flex;align-items:center;gap:14px;min-height:44px;" +
      "font:500 13px/1 'Geist Mono','Geist Mono Placeholder',monospace;letter-spacing:.04em;text-transform:uppercase}" +
      "#sk-menu button i{position:relative;display:block;width:22px;height:22px}" +
      "#sk-menu button i:before,#sk-menu button i:after{content:'';position:absolute;left:0;top:50%;width:22px;height:1.5px;background:#fff;transform:rotate(45deg)}" +
      "#sk-menu button i:after{transform:rotate(-45deg)}" +
      "#sk-menu nav{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 6vw}" +
      "#sk-menu nav a{font-family:Gambarino,'Gambarino Placeholder',serif;font-size:clamp(52px,9vw,120px);line-height:1.02;letter-spacing:-.04em;" +
      "color:#808080;text-decoration:none;width:max-content;transition:color .25s}" +
      "#sk-menu nav a:hover{color:#fff}" +
      "";
    document.head.appendChild(css);
    menu = document.createElement("div");
    menu.id = "sk-menu";
    menu.setAttribute("aria-hidden", "true");
    menu.innerHTML =
      '<div class="bar"><span class="lg">SALOME</span><button type="button" aria-label="Close menu">Close<i></i></button></div>' +
      '<nav><a href="./">Home</a><a href="#about">About</a><a href="projects.html">Projects</a><a href="contact.html">Contact</a></nav>';
    document.body.appendChild(menu);
    menu.querySelector("button").addEventListener("click", function () { setMenu(false); });
  }
  function setMenu(open) {
    if (!menu) buildMenu();
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    if (window.lenis) { if (open) window.lenis.stop(); else window.lenis.start(); }
  }
  function closeMenu() { if (menu && menu.classList.contains("open")) setMenu(false); }

  // "Open" in the homepage header
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t.closest || !t.closest(HEADER) || t.closest("a")) return;
    var trigger = t.closest('[data-framer-name="Variant 1"],[data-framer-name="Icon"]') || /^open$/i.test((t.textContent || "").trim());
    if (!trigger) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setMenu(true);
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  // Handle Home / About / Projects / Contact ourselves, before Framer's router sees the click.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    var t = text(a);
    if (!ROUTES.hasOwnProperty(t)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (t === "projects" || t === "contact" || t === "contacts") { window.location.href = ROUTES[t]; return; }
    closeMenu();
    setTimeout(function () {
      if (t === "home") {
        history.replaceState(null, "", "./");
        goTo(0);
      } else {
        var el = document.getElementById("about");
        history.replaceState(null, "", "#about");
        if (el) goTo(el.getBoundingClientRect().top + window.scrollY - 20);
      }
    }, 120);
  }, true);

  // Smooth scroll, with a jump as fallback if smooth scrolling is interrupted
  function goTo(y) {
    if (window.lenis) { window.lenis.scrollTo(y, { duration: 1.2 }); }
    else { window.scrollTo({ top: y, behavior: "smooth" }); }
    setTimeout(function () { if (Math.abs(window.scrollY - y) > 5) window.scrollTo(0, y); }, 1800);
  }

  // Arriving from another page with #about
  function jumpToHash() {
    if (location.hash === "#about") {
      var el = document.getElementById("about");
      if (!el) return;
      var y = el.getBoundingClientRect().top + window.scrollY - 20;
      if (window.lenis) window.lenis.scrollTo(y, { immediate: true }); else window.scrollTo({ top: y });
    }
  }

  // Project images open the same page as their View button
  function linkImages() {
    document.querySelectorAll("a.sk-view").forEach(function (a) {
      var card = a.parentElement;
      while (card && !card.querySelector("img")) card = card.parentElement;
      if (!card) return;
      var img = card.querySelector("img");
      var box = img.closest('[class$="-container"]') || img.parentElement;
      if (box.dataset.skLinked) return;
      box.dataset.skLinked = "1";
      box.style.cursor = "pointer";
      box.addEventListener("click", function () {
        if (a.target === "_blank") window.open(a.href, "_blank", "noopener");
        else window.location.href = a.href;
      });
    });
  }

  linkImages();
  window.addEventListener("load", linkImages);
  fix();
  document.addEventListener("DOMContentLoaded", fix);
  window.addEventListener("load", function () { fix(); setTimeout(jumpToHash, 300); });
  document.querySelectorAll(HEADER + ' [data-framer-name="Variant 1"]').forEach(function (el) { el.style.cursor = "pointer"; });
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
})();
