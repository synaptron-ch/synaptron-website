(function () {
  "use strict";

  if (window.__synaptronSandVeilTransition) return;
  window.__synaptronSandVeilTransition = true;

  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var veil = document.createElement("div");
  var transitionTimer = 0;

  veil.id = "sand-transition-veil";
  veil.setAttribute("aria-hidden", "true");
  veil.innerHTML =
    '<span class="sand-veil-field"></span>' +
    '<span class="sand-veil-horizon"></span>';
  document.body.appendChild(veil);

  function currentHeading() {
    return document.querySelector(
      ".deck-slide.active .hero-copy h1, .deck-slide.active .slide-head h2, .deck-slide.active .contact-copy h2",
    );
  }

  function revealIncomingHeading() {
    window.setTimeout(function () {
      var incoming = currentHeading();
      if (!incoming) return;
      incoming.classList.remove("veil-arrive");
      void incoming.offsetWidth;
      incoming.classList.add("veil-arrive");
      window.setTimeout(function () {
        incoming.classList.remove("veil-arrive");
      }, 760);
    }, 110);
  }

  function transitionFromHeading(heading) {
    if (!heading || motionQuery.matches) return;

    window.clearTimeout(transitionTimer);
    heading.classList.remove("veil-source-out");
    void heading.offsetWidth;
    heading.classList.add("veil-source-out");
    veil.classList.remove("active");
    void veil.offsetWidth;
    veil.classList.add("active");
    document.body.classList.add("veil-transitioning");

    revealIncomingHeading();

    transitionTimer = window.setTimeout(function () {
      heading.classList.remove("veil-source-out");
      veil.classList.remove("active");
      document.body.classList.remove("veil-transitioning");
    }, 920);
  }

  function isChapterControl(target) {
    return target.closest(
      ".deck-header nav button, .hero-actions button, .deck-controls button:not(.footer-legal), .index-card li button, .brand",
    );
  }

  document.addEventListener(
    "click",
    function (event) {
      if (!isChapterControl(event.target)) return;
      transitionFromHeading(currentHeading());
    },
    true,
  );

  document.addEventListener(
    "keydown",
    function (event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (document.querySelector(".capability-overlay, .index-overlay")) return;
      transitionFromHeading(currentHeading());
    },
    true,
  );
})();
