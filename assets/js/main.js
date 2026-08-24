/* Аудит CMD в Лесном Городке — общий скрипт сайта.
   Без зависимостей, без сборщиков. Работает локально и на GitHub Pages. */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initActiveNav();
    initBackToTop();
  });

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  function initActiveNav() {
    var current = (document.body.getAttribute("data-page") || "").trim();
    if (!current) return;
    var links = document.querySelectorAll(".site-nav a[data-page]");
    links.forEach(function (a) {
      if (a.getAttribute("data-page") === current) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function initBackToTop() {
    var btn = document.getElementById("backtotop");
    if (!btn) return;
    var onScroll = function () {
      if (window.scrollY > 480) {
        btn.classList.add("show");
      } else {
        btn.classList.remove("show");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    onScroll();
  }
})();
