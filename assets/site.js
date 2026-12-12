/* SYNAPTRON – kleine, abhängigkeitsfreie Interaktionen */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header state on scroll
  var header = document.querySelector('[data-header]');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var btn = document.querySelector('[data-menu]');
  if (btn) {
    var setOpen = function (open) {
      doc.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('.sr').textContent = open ? btn.dataset.close : btn.dataset.open;
    };
    btn.addEventListener('click', function () { setOpen(!doc.classList.contains('menu-open')); });
    document.querySelectorAll('.main-nav a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // close language menu when clicking elsewhere
  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.lang[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
  });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // active section in nav
  var links = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id];
        if (a && en.isIntersecting) { links.forEach(function (x) { x.classList.remove('active'); }); a.classList.add('active'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  // hero light beam: flash at the brightest point, then a pulse travels right to left
  var frame = document.querySelector('.hero-frame');
  if (frame && !reduce) {
    var run = function () {
      frame.classList.remove('beam-run');
      void frame.offsetWidth;
      frame.classList.add('beam-run');
    };
    var timer;
    var start = function () { setTimeout(run, 700); timer = setInterval(function () { if (!document.hidden && window.scrollY < window.innerHeight) run(); }, 11000); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  }
})();
