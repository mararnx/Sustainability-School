/* Sustainability Scool — interactions
   Libraries: Lenis (smooth scroll), GSAP + ScrollTrigger (reveals) */

(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* duplicate marquee content for a seamless loop */
  var track = document.querySelector(".marquee-track");
  if (track) track.innerHTML += track.innerHTML;

  /* ----- mobile nav ----- */
  var nav = document.querySelector(".nav");
  var navToggle = document.querySelector(".nav-toggle");
  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- graceful fallback if CDNs are unreachable ----- */
  if (typeof gsap === "undefined" || reduceMotion) {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-in");
    });
    if (reduceMotion) return;
  }

  /* ----- smooth scroll ----- */
  if (typeof Lenis !== "undefined" && !reduceMotion) {
    var lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // keep anchor links working with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var target = document.querySelector(a.getAttribute("href"));
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -70 });
        }
      });
    });
  }

  /* ----- scroll reveals ----- */
  if (typeof gsap !== "undefined" && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      gsap.fromTo(
        el,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onComplete: function () { el.classList.add("is-in"); }
        }
      );
    });

    /* safety net: if triggers can't fire (rare), never leave content hidden */
    setTimeout(function () {
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && getComputedStyle(el).opacity === "0") {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.5, overwrite: true });
          el.classList.add("is-in");
        }
      });
    }, 2500);

    /* hero stage: gentle float + parallax */
    gsap.to(".chip-a", { y: -14, rotation: 5.5, duration: 3.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to(".chip-b", { y: 12, rotation: -6.5, duration: 4.1, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to(".chip-c", { y: -10, duration: 3.8, yoyo: true, repeat: -1, ease: "sine.inOut" });

    gsap.to(".hero-stage", {
      yPercent: 6,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ----- drag to scroll the workshop rail ----- */
  var rail = document.querySelector("[data-rail]");
  if (rail) {
    var isDown = false, startX = 0, startScroll = 0, moved = false;

    rail.addEventListener("pointerdown", function (e) {
      isDown = true;
      moved = false;
      startX = e.clientX;
      startScroll = rail.scrollLeft;
      rail.classList.add("dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!isDown) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", function () {
      isDown = false;
      rail.classList.remove("dragging");
    });
    /* prevent accidental link/image drags */
    rail.addEventListener("dragstart", function (e) { e.preventDefault(); });
    rail.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
})();
