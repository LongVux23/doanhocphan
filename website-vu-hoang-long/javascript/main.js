
(function () {
  "use strict";

  function resolvePath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur === null || cur === undefined) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function applyDataBindings() {
    if (!window.SITE_DATA) return;

    document.querySelectorAll("[data-bind]").forEach(function (el) {
      var val = resolvePath(window.SITE_DATA, el.getAttribute("data-bind"));
      if (val !== undefined && val !== null) {
        el.textContent = String(val);
      }
    });

    document.querySelectorAll("[data-bind-src]").forEach(function (el) {
      var val = resolvePath(window.SITE_DATA, el.getAttribute("data-bind-src"));
      if (val) {
        el.setAttribute("src", String(val));
      }
    });

    document.querySelectorAll("[data-bind-href]").forEach(function (el) {
      var val = resolvePath(window.SITE_DATA, el.getAttribute("data-bind-href"));
      if (val) {
        var prefix = el.getAttribute("data-href-prefix") || "";
        el.setAttribute("href", prefix + String(val));
      }
    });
  }

  function initThemeToggle() {
    var root = document.documentElement;
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function updateButtonUI(theme) {
      var isDark = theme === "dark";
      btn.setAttribute(
        "aria-label",
        isDark ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"
      );
      btn.setAttribute(
        "title",
        isDark ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"
      );
      btn.innerHTML = isDark
        ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
        : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }

    var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    updateButtonUI(current);

    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      if (next === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("site-theme", next);
      } catch (e) {}
      updateButtonUI(next);
    });
  }

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var opened = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", opened ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeMenu();
    });
  }

  function initScrollHelpers() {
    var progressBar = document.getElementById("read-progress");
    var backBtn = document.getElementById("back-to-top");

    function onScroll() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (progressBar) {
        var percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = percent.toFixed(1) + "%";
      }
      if (backBtn) {
        backBtn.classList.toggle("is-visible", scrollTop > 280);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length > 0) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove("is-pending");
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06 }
      );
      revealEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.96) {
          el.classList.add("is-pending");
        }
        io.observe(el);
      });
    }
  }

  function initYear() {
    var yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  window.SITE_UTILS = {
    escapeHtml: function (str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    applyDataBindings();
    initThemeToggle();
    initMobileNav();
    initScrollHelpers();
    initYear();
  });
})();
