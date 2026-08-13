(function () {
  "use strict";

  /* ---------------- Mobile menu ---------------- */
  var menuBtn = document.getElementById("mobile-menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");
  var menuBackdrop = document.getElementById("mobile-menu-backdrop");

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("translate-x-full");
    menuBackdrop && menuBackdrop.classList.remove("opacity-0", "pointer-events-none");
    document.body.classList.add("overflow-hidden");
    menuBtn && menuBtn.setAttribute("aria-expanded", "true");
  }
  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("translate-x-full");
    menuBackdrop && menuBackdrop.classList.add("opacity-0", "pointer-events-none");
    document.body.classList.remove("overflow-hidden");
    menuBtn && menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var isOpen = !mobileMenu.classList.contains("translate-x-full");
      isOpen ? closeMenu() : openMenu();
    });
    menuBackdrop && menuBackdrop.addEventListener("click", closeMenu);
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------------- Sticky nav: shrink + solidify on scroll ---------------- */
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) {
        header.classList.add("nav-scrolled");
      } else {
        header.classList.remove("nav-scrolled");
      }
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Scroll-reveal (IntersectionObserver) ---------------- */
  var revealEls = document.querySelectorAll(".reveal, .reveal-scale");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var delay = entry.target.getAttribute("data-delay");
            if (delay) entry.target.style.transitionDelay = delay + "ms";
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------------- Animated counters ---------------- */
  var counters = document.querySelectorAll("[data-counter]");
  if ("IntersectionObserver" in window && counters.length) {
    var countIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseFloat(el.getAttribute("data-counter"));
          var suffix = el.getAttribute("data-suffix") || "";
          var duration = 1100;
          var startTime = null;

          function step(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var value = Math.round(target * eased);
            el.textContent = value + suffix;
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          countIo.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) {
      countIo.observe(el);
    });
  }

  /* ---------------- Ripple effect on buttons ---------------- */
  document.querySelectorAll(".btn-primary, .btn-secondary, .btn-gold, .btn-ghost-dark").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement("span");
      var size = Math.max(rect.width, rect.height) * 2;
      ripple.style.position = "absolute";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
      ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
      ripple.style.borderRadius = "50%";
      ripple.style.background = "rgba(255,255,255,0.35)";
      ripple.style.transform = "scale(0)";
      ripple.style.opacity = "1";
      ripple.style.pointerEvents = "none";
      ripple.style.transition = "transform 0.6s ease, opacity 0.6s ease";
      btn.style.position = btn.style.position || "relative";
      btn.appendChild(ripple);
      requestAnimationFrame(function () {
        ripple.style.transform = "scale(1)";
        ripple.style.opacity = "0";
      });
      setTimeout(function () {
        ripple.remove();
      }, 650);
    });
  });

  /* ---------------- Save/unsave heart micro-animation ---------------- */
  document.querySelectorAll("[data-heart-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.classList.add("animate-wiggle");
    });
  });

  /* ---------------- Quiz: live progress bar ---------------- */
  var quizForm = document.getElementById("quiz-form");
  var progressBar = document.getElementById("quiz-progress-bar");
  var progressLabel = document.getElementById("quiz-progress-label");
  if (quizForm && progressBar) {
    var totalSteps = quizForm.querySelectorAll("[data-quiz-step]").length;
    var updateProgress = function () {
      var answered = 0;
      quizForm.querySelectorAll("[data-quiz-step]").forEach(function (step) {
        var filled = step.querySelector("input:checked, select option:checked:not([value=''])");
        var textFilled = step.querySelector("input[type=text]:not([value='']), input[type=tel]:not([value='']), input[type=email]:not([value=''])");
        if ((filled && filled.value) || textFilled) answered++;
      });
      var pct = Math.min(100, Math.round((answered / totalSteps) * 100));
      progressBar.style.width = pct + "%";
      if (progressLabel) progressLabel.textContent = pct + "% complete";
    };
    quizForm.addEventListener("change", updateProgress);
    updateProgress();
  }
})();
