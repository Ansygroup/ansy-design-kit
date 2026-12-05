/* ============================================================
   ANSY DESIGN KIT — motion layer
   ~4KB, no dependencies. Everything degrades to a static page.
   Hooks: [data-reveal] [data-reveal-mask] [data-stagger] [data-scroll] [data-unclip]
          [data-parallax] [data-magnetic] [data-header]
   ============================================================ */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var prefersReduced = function () { return reduced.matches; };
  var supportsIO = "IntersectionObserver" in window;

  /* ---------- 0. clip + rise reveals (CSS transitions, .is-in) ---------- */
  function initClip() {
    var nodes = document.querySelectorAll("[data-scroll], [data-unclip]");
    if (!nodes.length) return;
    if (!supportsIO || prefersReduced()) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px", threshold: 0 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 1. scroll reveal ---------- */
  function initReveal() {
    var nodes = document.querySelectorAll("[data-reveal], [data-reveal-mask]");
    if (!nodes.length) return;

    if (!supportsIO || prefersReduced()) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 2. staggered entrances ---------- */
  function initStagger() {
    document.querySelectorAll("[data-stagger]").forEach(function (group) {
      var step = parseFloat(group.getAttribute("data-stagger")) || 70;
      var kids = group.querySelectorAll("[data-reveal], [data-reveal-mask]");
      kids.forEach(function (kid, i) {
        kid.style.setProperty("--i", String(i));
        kid.style.transitionDelay = "calc(var(--i) * " + step + "ms)";
      });
    });
  }

  /* ---------- 3. parallax ---------- */
  function initParallax() {
    var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    if (!layers.length || prefersReduced()) return;

    var ticking = false;
    function frame() {
      ticking = false;
      var vh = window.innerHeight;
      layers.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        var factor = parseFloat(el.getAttribute("data-parallax")) || 0.1;
        var progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        el.style.transform = "translate3d(0," + (progress * factor * -100).toFixed(2) + "px,0)";
      });
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
  }

  /* ---------- 4. magnetic buttons ---------- */
  function initMagnetic() {
    if (prefersReduced() || window.matchMedia("(hover: none)").matches) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (el) {
      var strength = parseFloat(el.getAttribute("data-magnetic")) || 8;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.transform = "translate(" + (x * strength).toFixed(2) + "px," + (y * strength).toFixed(2) + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- 5. header state ---------- */
  function initHeader() {
    var header = document.querySelector("[data-header]");
    if (!header) return;
    var last = window.scrollY > 8;
    header.classList.toggle("is-scrolled", last);
    window.addEventListener(
      "scroll",
      function () {
        var now = window.scrollY > 8;
        if (now !== last) {
          last = now;
          header.classList.toggle("is-scrolled", now);
        }
      },
      { passive: true }
    );
  }

  /* ---------- 6. page transition in ---------- */
  function initPageEnter() {
    requestAnimationFrame(function () {
      document.documentElement.classList.add("is-loaded");
      document.body.classList.add("is-loaded");
    });
  }


  /* ---------- 7. pointer-reactive media ---------- */
  function initReactive() {
    if (prefersReduced() || window.matchMedia("(hover: none)").matches) return;
    document.querySelectorAll("[data-reactive]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--mx", 0);
        el.style.setProperty("--my", 0);
      });
    });
  }

  /* ---------- 8. scroll-linked reading progress ---------- */
  function initProgress() {
    var bar = document.querySelector("[data-progress]");
    if (!bar || prefersReduced()) return;
    function update() {
      var el = document.documentElement;
      var max = el.scrollHeight - el.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? el.scrollTop / max : 0).toFixed(4) + ")";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- 9. pointer tilt ---------- */
  function initTilt() {
    if (prefersReduced() || window.matchMedia("(hover: none)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      var max = 6;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (x * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * max * 2).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- 10. spotlight that follows the cursor ---------- */
  function initSpotlight() {
    if (prefersReduced() || window.matchMedia("(hover: none)").matches) return;
    document.querySelectorAll("[data-spotlight]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--sx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        el.style.setProperty("--sy", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
      });
    });
  }

  /* ---------- 11. word-by-word headline ---------- */
  function initWords() {
    if (prefersReduced()) return;
    document.querySelectorAll("[data-words]").forEach(function (root) {
      if (root.dataset.split === "done") return;
      var i = 0;
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var parts = child.textContent.split(/(\s+)/);
            var frag = document.createDocumentFragment();
            parts.forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              var outer = document.createElement("span");
              outer.className = "w";
              var inner = document.createElement("span");
              inner.className = "wi";
              inner.style.setProperty("--i", String(i++));
              inner.textContent = part;
              outer.appendChild(inner);
              frag.appendChild(outer);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1) {
            walk(child);
          }
        });
      };
      walk(root);
      root.dataset.split = "done";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { root.classList.add("is-in"); });
      });
    });
  }

  /* ---------- 12. numbers that count up ---------- */
  function initCount() {
    var nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    var run = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var prefix = el.getAttribute("data-prefix") || "";
      var dec = (el.getAttribute("data-count").split(".")[1] || "").length;
      if (prefersReduced() || isNaN(target)) { el.textContent = prefix + target + suffix; return; }
      var start = null;
      var dur = 1100;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (target * eased).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!supportsIO) { nodes.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 12. splash ---------- */
  function initSplash() {
    var el = document.querySelector("[data-splash]");
    if (!el) return;
    var done = function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      document.documentElement.classList.remove("is-splashing");
    };
    if (prefersReduced()) { done(); return; }
    try { if (sessionStorage.getItem("ansy-splash") === "1") { done(); return; } } catch (e) {}

    document.documentElement.classList.add("is-splashing");
    var count = el.querySelector("[data-splash-count]");
    var start = null;
    var dur = 700;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      if (count) count.textContent = String(Math.round(100 * eased));
      if (p < 1) { requestAnimationFrame(step); return; }
      el.classList.add("is-splash-out");
      setTimeout(function () {
        try { sessionStorage.setItem("ansy-splash", "1"); } catch (e) {}
        done();
      }, 620);
    }
    requestAnimationFrame(step);
  }

  /* ---------- boot ---------- */
  function boot() {
    initSplash();
    initPageEnter();
    initStagger();
    initReveal();
    initClip();
    initParallax();
    initMagnetic();
    initHeader();
    initReactive();
    initProgress();
    initTilt();
    initSpotlight();
    initWords();
    initCount();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* re-run reveals for content added later (e.g. filters) */
  window.ansyMotion = { initReveal: initReveal };
})();
