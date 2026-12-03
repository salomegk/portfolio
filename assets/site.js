// Shared script for projects.html and contact.html
(function () {
  // menu
  var btn = document.getElementById('menuBtn');
  var label = document.getElementById('menuLabel');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    label.textContent = open ? 'Close' : 'Open';
    if (window.lenis) { if (open) window.lenis.stop(); else window.lenis.start(); }
  }
  btn.addEventListener('click', function () {
    setMenu(!document.body.classList.contains('menu-open'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // fade in on scroll
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  // grey placeholder text in selects until something is chosen
  document.querySelectorAll('.field select').forEach(function (s) {
    s.addEventListener('change', function () { s.classList.toggle('chosen', s.value !== ''); });
  });

  // only one FAQ open at a time
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
