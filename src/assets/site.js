/* SYNAPTRON – kleine, abhängigkeitsfreie Interaktionen */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // intro: ends by itself (CSS); click, key or scroll skips it
  var intro = document.querySelector('[data-intro]');
  var introActive = doc.classList.contains('intro-on');
  function introDone() {
    if (!introActive) return;
    introActive = false;
    doc.classList.remove('intro-on', 'intro-skip', 'intro-landed');
    if (intro) intro.remove();
    window.dispatchEvent(new Event('intro:done'));
  }
  if (introActive && intro) {
    intro.addEventListener('animationend', function (e) { if (e.target === intro) introDone(); });
    var skip = function () { if (introActive) doc.classList.add('intro-skip'); };
    // enhancement: the logo flies into its place in the header instead of fading out
    var logo = intro.querySelector('.intro-logo');
    var word = intro.querySelector('.word');
    var brand = document.querySelector('.brand img');
    if (logo && word && brand && logo.animate) {
      intro.style.animation = 'none';
      logo.style.animation = 'none';
      var flyAt = Math.max(0, 3000 - performance.now());
      setTimeout(function () {
        if (!introActive || doc.classList.contains('intro-skip')) return;
        var L = logo.getBoundingClientRect(), w = word.getBoundingClientRect(), h = brand.getBoundingClientRect();
        var sc = (h.width * 300 / 304) / w.width;
        var tx = (h.left + h.width * 2 / 304) - (L.left + (w.left - L.left) * sc);
        var ty = (h.top + h.height * 70 / 72) - (L.top + (w.bottom - L.top) * sc);
        var ease = 'cubic-bezier(0.65, 0, 0.25, 1)';
        logo.style.transformOrigin = '0 0';
        intro.style.background = 'rgb(11, 10, 9)';
        var claim = intro.querySelector('.intro-claim');
        if (claim) claim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
        intro.querySelectorAll('.flash, .flash-core, .arc-glow').forEach(function (el) {
          el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], { duration: 500, fill: 'forwards' });
        });
        intro.animate([{ backgroundColor: 'rgba(11, 10, 9, 1)' }, { backgroundColor: 'rgba(11, 10, 9, 0)' }], { duration: 900, delay: 250, easing: ease, fill: 'forwards' });
        var fly = logo.animate([{ transform: 'none' }, { transform: 'translate(' + tx + 'px, ' + ty + 'px) scale(' + sc + ')' }], { duration: 1150, easing: ease, fill: 'forwards' });
        fly.onfinish = function () {
          doc.classList.add('intro-landed');
          logo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }).onfinish = introDone;
        };
      }, flyAt);
    }
    ['click', 'keydown', 'wheel', 'touchstart'].forEach(function (t) { window.addEventListener(t, skip, { once: true, passive: true }); });
    setTimeout(introDone, 5000);
  } else if (intro) {
    intro.remove();
  }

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
    var start = function () { setTimeout(run, introActive ? 0 : 700); timer = setInterval(function () { if (!document.hidden && window.scrollY < window.innerHeight) run(); }, 11000); };
    if (introActive) window.addEventListener('intro:done', function () { setTimeout(start, 150); }, { once: true });
    else if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  }
})();
