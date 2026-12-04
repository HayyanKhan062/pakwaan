/* Pakwaan animations: scroll reveals, fly-to-cart, badge pops, counters,
   countdown pulse, ripple, toasts, tracking fill, header shrink,
   back-to-top and carousel controls. Loaded AFTER main.js. */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) { return; }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }

  /* ---------- Scroll reveals (AOS-style) ---------- */
  var REVEAL_SELECTORS = ".section-head, .special-banner, .card, .menu-item, " +
    ".cat-tile, .step, .testi, .diff-card, .review-card, .faq-item, .info-card, " +
    ".page-hero h1, .page-hero p, .quote-box, .pd-fact, .pd-ingredients, " +
    ".nutrition-box, .combo-option";

  var revealObserver = null;

  function revealEl(el, stagger) {
    if (!el || el.dataset.revealDone) { return; }
    el.dataset.revealDone = "1";
    if (reducedMotion) {
      el.classList.add("revealed");
      return;
    }
    var anim = "animate__fadeInUp";
    if (el.matches(".page-hero h1")) { anim = "animate__fadeInDown"; }
    el.setAttribute("data-reveal", anim);
    if (stagger) { el.style.setProperty("--animate-delay", stagger + "s"); }
    el.classList.add("reveal");
    if (revealObserver) { revealObserver.observe(el); }
  }

  function scanReveals(root, stagger) {
    var parents = {};
    (root || document).querySelectorAll(REVEAL_SELECTORS).forEach(function (el) {
      var d = 0;
      if (stagger) {
        var key = el.parentElement;
        parents[key] = (parents[key] || 0);
        d = Math.min(parents[key] * 0.07, 0.42);
        parents[key]++;
      }
      revealEl(el, d);
    });
  }

  function initReveals() {
    if (reducedMotion) {
      scanReveals(document, false);
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var el = entry.target;
        revealObserver.unobserve(el);
        var anim = el.getAttribute("data-reveal") || "animate__fadeInUp";
        el.classList.add("animate__animated", anim);
        el.classList.remove("reveal");
        el.classList.add("revealed");
        el.addEventListener("animationend", function h() {
          el.classList.remove("animate__animated", anim);
          el.style.removeProperty("--animate-delay");
          el.removeEventListener("animationend", h);
        });
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    scanReveals(document, true);

    /* Catch content rendered later (shop filters, cart, wishlist, track). */
    var mo = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) { return; }
          if (node.matches && node.matches(REVEAL_SELECTORS)) { revealEl(node, 0); }
          if (node.querySelectorAll) {
            node.querySelectorAll(REVEAL_SELECTORS).forEach(function (el) { revealEl(el, 0); });
          }
          fadeImgs(node);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- Animated counters on the home stats ---------- */
  function initCounters() {
    var stats = document.querySelectorAll(".hero-stats .stat b");
    if (!stats.length) { return; }
    function run() {
      stats.forEach(function (el) {
        var m = el.textContent.trim().match(/^([\d.]+)(.*)$/);
        if (!m) { return; }
        var target = parseFloat(m[1]);
        var suffix = m[2] || "";
        var decimals = m[1].indexOf(".") !== -1 ? 1 : 0;
        if (reducedMotion) {
          el.textContent = target.toFixed(decimals) + suffix;
          return;
        }
        var start = null;
        function step(ts) {
          if (!start) { start = ts; }
          var p = Math.min(1, (ts - start) / 1200);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (p < 1) { requestAnimationFrame(step); }
        }
        requestAnimationFrame(step);
      });
    }
    setTimeout(run, 350);
  }

  /* ---------- Deal countdown pulses every second ---------- */
  function initCountdownPulse() {
    var cd = document.getElementById("deal-countdown");
    if (!cd || reducedMotion) { return; }
    var obs = new MutationObserver(function () {
      cd.classList.remove("tick");
      void cd.offsetWidth;
      cd.classList.add("tick");
    });
    obs.observe(cd, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- Fly to cart ---------- */
  function findDishImg(btn) {
    var wrap = btn.closest(".card, .menu-item, .special-banner, .product-detail, .cart-item");
    if (wrap) {
      var img = wrap.querySelector("img");
      if (img) { return img; }
    }
    return null;
  }

  function flyToCart(btn) {
    var img = findDishImg(btn);
    if (!img) { return; }
    var r = img.getBoundingClientRect();
    if (r.width < 10) { return; }
    var cartLink = document.querySelector('a[href="cart.html"]');
    var cr = cartLink ? cartLink.getBoundingClientRect() : null;
    var tx = (cr && cr.width > 0) ? cr.left + cr.width / 2 : window.innerWidth - 40;
    var ty = (cr && cr.width > 0) ? cr.top + cr.height / 2 : 24;
    var clone = img.cloneNode();
    clone.className = "fly-img";
    clone.style.left = r.left + "px";
    clone.style.top = r.top + "px";
    clone.style.width = r.width + "px";
    clone.style.height = r.height + "px";
    document.body.appendChild(clone);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        clone.style.left = (tx - 14) + "px";
        clone.style.top = (ty - 14) + "px";
        clone.style.width = "28px";
        clone.style.height = "28px";
        clone.style.opacity = "0.25";
        clone.style.transform = "rotate(12deg)";
      });
    });
    setTimeout(function () { clone.remove(); }, 750);
  }

  /* ---------- Badge pop when the count changes ---------- */
  function initBadgePop() {
    document.querySelectorAll("[data-cart-count], [data-wishlist-count]").forEach(function (badge) {
      var obs = new MutationObserver(function () {
        badge.classList.remove("pop");
        void badge.offsetWidth;
        badge.classList.add("pop");
      });
      obs.observe(badge, { childList: true, characterData: true, subtree: true });
    });
  }

  /* ---------- Button ripple ---------- */
  function ripple(btn, e) {
    if (reducedMotion) { return; }
    var rect = btn.getBoundingClientRect();
    var d = Math.max(rect.width, rect.height);
    var span = document.createElement("span");
    span.className = "ripple";
    span.style.width = d + "px";
    span.style.height = d + "px";
    span.style.left = (e.clientX - rect.left - d / 2) + "px";
    span.style.top = (e.clientY - rect.top - d / 2) + "px";
    btn.appendChild(span);
    setTimeout(function () { span.remove(); }, 650);
  }

  /* ---------- Order tracking fill line ---------- */
  function initTrackFill() {
    var result = document.getElementById("track-result");
    if (!result) { return; }
    function applyFill() {
      var steps = result.querySelector(".track-steps");
      if (!steps) { return; }
      var dots = steps.querySelectorAll(".track-dot");
      if (!dots.length) { return; }
      var fill = steps.querySelector(".track-fill");
      if (!fill) {
        fill = document.createElement("div");
        fill.className = "track-fill";
        steps.insertBefore(fill, steps.firstChild);
      }
      var current = steps.querySelector(".track-step.current .track-dot") || dots[dots.length - 1];
      var firstTop = dots[0].getBoundingClientRect().top;
      var curTop = current.getBoundingClientRect().top;
      fill.style.height = Math.max(0, curTop - firstTop) + "px";
    }
    var obs = new MutationObserver(function () { setTimeout(applyFill, 30); });
    obs.observe(result, { childList: true, subtree: true });
    if (result.querySelector(".track-steps")) { setTimeout(applyFill, 30); }
  }

  /* ---------- Checkout success animation and toast ---------- */
  function initCheckoutSuccess() {
    var form = document.getElementById("checkout-form");
    var confirmEl = document.getElementById("order-confirmation");
    if (!form || !confirmEl) { return; }
    form.addEventListener("submit", function () {
      setTimeout(function () {
        if (confirmEl.style.display !== "block") { return; }
        var check = confirmEl.querySelector(".success-check");
        if (check && !reducedMotion) {
          check.classList.add("animate__animated", "animate__zoomIn");
        }
        var oid = document.getElementById("confirm-order-id");
        if (oid && !reducedMotion) {
          oid.style.setProperty("--animate-delay", "0.25s");
          oid.classList.add("animate__animated", "animate__zoomIn");
        }
        if (oid && oid.textContent) { toast("Order placed: " + oid.textContent); }
      }, 60);
    });
  }

  /* ---------- Newsletter toast ---------- */
  function initNewsletterToast() {
    var form = document.getElementById("newsletter-form");
    if (!form) { return; }
    form.addEventListener("submit", function () {
      setTimeout(function () {
        var msg = document.getElementById("newsletter-msg");
        if (msg && msg.classList.contains("ok")) {
          toast("You are subscribed to the Pakwaan newsletter.");
        }
      }, 30);
    });
  }

  /* ---------- Header shrink and back-to-top ---------- */
  function initScrollUi() {
    var header = document.querySelector(".site-header");
    var btt = document.createElement("button");
    btt.id = "back-to-top";
    btt.type = "button";
    btt.setAttribute("aria-label", "Back to top");
    btt.textContent = "↑";
    document.body.appendChild(btt);
    function onScroll() {
      if (header) { header.classList.toggle("scrolled", window.scrollY > 12); }
      btt.classList.toggle("show", window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    btt.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
    onScroll();
  }

  /* ---------- Images fade in on load ---------- */
  function fadeImgs(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var imgs = scope.querySelectorAll(".card img, .menu-item img, .cat-tile img, " +
      ".special-banner img, .hero-img-wrap img, .product-detail img, " +
      ".cart-item img, .combo-option img");
    imgs.forEach(function (img) {
      if (img.classList.contains("fade-img")) { return; }
      img.classList.add("fade-img");
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add("loaded");
      } else {
        img.addEventListener("load", function () { img.classList.add("loaded"); });
        img.addEventListener("error", function () { img.classList.add("loaded"); });
      }
    });
    if (root && root.nodeType === 1 && root.tagName === "IMG") {
      root.classList.add("fade-img");
      if (root.complete) { root.classList.add("loaded"); }
    }
  }

  /* ---------- Global click delegation ---------- */
  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest("[data-add], #pd-add");
    if (addBtn && !reducedMotion) { flyToCart(addBtn); }
    var wish = e.target.closest("[data-wish]");
    if (wish && !reducedMotion) {
      wish.classList.remove("animate__animated", "animate__heartBeat");
      void wish.offsetWidth;
      wish.classList.add("animate__animated", "animate__heartBeat");
    }
    var btn = e.target.closest(".btn");
    if (btn) { ripple(btn, e); }
    var prev = e.target.closest("[data-carousel-prev]");
    var next = e.target.closest("[data-carousel-next]");
    var id = prev ? prev.getAttribute("data-carousel-prev")
      : next ? next.getAttribute("data-carousel-next") : null;
    if (id) {
      var el = document.getElementById(id);
      if (el) {
        el.scrollBy({ left: prev ? -300 : 300, behavior: reducedMotion ? "auto" : "smooth" });
      }
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    initReveals();
    initCounters();
    initCountdownPulse();
    initBadgePop();
    initTrackFill();
    initCheckoutSuccess();
    initNewsletterToast();
    initScrollUi();
    fadeImgs(document);
  });
})();
