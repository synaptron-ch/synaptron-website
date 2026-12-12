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
    // enhancement: at the end the logo dissolves into light fragments that flow to the header
    // and re-assemble there as the small logo (letter-by-letter, left to right) – like a morph.
    var logo = intro.querySelector('.intro-logo');
    var brand = document.querySelector('.brand img');
    if (logo && brand && window.HTMLCanvasElement && window.XMLSerializer) {
      intro.style.animation = 'none';
      logo.style.animation = 'none';
      var at = Math.max(0, 3200 - performance.now());
      setTimeout(function () {
        if (!introActive || doc.classList.contains('intro-skip')) return;
        dissolve(logo, brand).catch(function () { doc.classList.add('intro-skip'); });
      }, at);
    }
  } else if (intro) {
    intro.remove();
  }

  function loadImg(src) {
    return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; });
  }
  function sample(img, w, h, step, minA) {
    var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    var x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
    var d = x.getImageData(0, 0, c.width, c.height).data, pts = [];
    for (var yy = 0; yy < c.height; yy += step) for (var xx = 0; xx < c.width; xx += step) {
      var k = (yy * c.width + xx) * 4;
      if (d[k + 3] > minA) pts.push([xx, yy, d[k], d[k + 1], d[k + 2]]);
    }
    return pts;
  }
  function dissolve(logo, brand) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var L = logo.getBoundingClientRect(), B = brand.getBoundingClientRect();
    var clone = logo.cloneNode(true);
    clone.querySelectorAll('.flash, .flash-core, .arc-glow').forEach(function (n) { n.remove(); });
    clone.querySelectorAll('.ig, .arc-l, .arc-r').forEach(function (n) { n.removeAttribute('class'); });
    clone.setAttribute('width', L.width); clone.setAttribute('height', L.height);
    var srcUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    return Promise.all([loadImg(srcUrl), loadImg(brand.currentSrc || brand.src)]).then(function (imgs) {
      var S = sample(imgs[0], L.width, L.height, 2, 90);
      var T = sample(imgs[1], B.width * 2, B.height * 2, 1, 90);
      if (S.length < 50 || T.length < 50) throw new Error('sample');
      var N = Math.min(2400, S.length);
      var pick = function (arr, n) { var out = []; for (var i = 0; i < n; i++) out.push(arr[Math.floor(i * arr.length / n)]); return out; };
      S = pick(S.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), N);
      T = pick(T.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), N);
      var cv = document.createElement('canvas'); cv.className = 'intro-particles';
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv);
      var ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
      var P = S.map(function (s, i) {
        var t = T[i];
        return { x0: L.left + s[0], y0: L.top + s[1], x1: B.left + t[0] / 2, y1: B.top + t[1] / 2,
          c: 'rgb(' + s[2] + ',' + s[3] + ',' + s[4] + ')', d: (s[0] / L.width) * 420 + Math.random() * 160,
          sw: (Math.random() - 0.5) * 90, ph: Math.random() * 6.28, sz: 1.1 + Math.random() * 1.1 };
      });
      logo.style.opacity = '0';
      var claim = intro.querySelector('.intro-claim');
      if (claim && claim.animate) claim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
      intro.style.background = 'rgb(11, 10, 9)';
      if (intro.animate) intro.animate([{ backgroundColor: 'rgba(11, 10, 9, 1)' }, { backgroundColor: 'rgba(11, 10, 9, 0)' }], { duration: 1100, delay: 500, easing: 'ease-in-out', fill: 'forwards' });
      var DUR = 1250, t0 = performance.now(), landed = false;
      var ease = function (u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
      return new Promise(function (resolve) {
        (function frame(now) {
          var el = now - t0, done = true, arrived = 0;
          ctx.clearRect(0, 0, innerWidth, innerHeight);
          for (var i = 0; i < P.length; i++) {
            var p = P[i], u = Math.min(1, Math.max(0, (el - p.d) / DUR));
            if (u < 1) done = false; else arrived++;
            var e = ease(u), wob = Math.sin(u * Math.PI) * p.sw, sp = Math.sin(u * Math.PI);
            var x = p.x0 + (p.x1 - p.x0) * e + Math.sin(p.ph + u * 9) * sp * 2.5;
            var y = p.y0 + (p.y1 - p.y0) * e + wob * sp * 0.35;
            var sz = p.sz + (0.8 - p.sz) * e + sp * 0.6;
            ctx.globalAlpha = (0.55 + 0.45 * (1 - sp)) * (1 - 0.2 * e);
            ctx.fillStyle = sp > 0.35 ? '#ffd9a6' : p.c;
            ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
          }
          // show the real logo only once (almost) every fragment has arrived, then cross-fade
          if (!landed && arrived / P.length > 0.93) {
            landed = true;
            doc.classList.add('intro-landed');
            cv.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: "ease-out", fill: "forwards" }).onfinish = function () { cv.remove(); introDone(); resolve(); };
          }
          if (!done || !landed) requestAnimationFrame(frame);
        })(t0);
      });
    });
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

  // hero light beam: short flash at the brightest point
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
