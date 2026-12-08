/* Advisora Connect clone — shared UI behaviour (no backend) */
(function () {
  "use strict";

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Mobile menu */
  var burger = document.querySelector(".hamburger");
  var mobileMenu = document.querySelector(".mobile-menu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      mobileMenu.classList.toggle("open");
      burger.setAttribute("aria-expanded", mobileMenu.classList.contains("open") ? "true" : "false");
    });
  }

  /* Cookie banner (front-end only; dismiss stored locally) */
  var banner = document.querySelector("[data-cookie-banner]");
  if (banner) {
    var stored = null;
    try { stored = localStorage.getItem("advisora-cookie-consent"); } catch (e) { /* private mode */ }
    if (!stored) banner.classList.remove("hidden");
    banner.querySelectorAll("[data-cookie-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        try { localStorage.setItem("advisora-cookie-consent", btn.getAttribute("data-cookie-choice")); } catch (e) { /* ignore */ }
        banner.classList.add("hidden");
      });
    });
  }

  /* Search modal (⌘K / Ctrl+K) — searches this clone's own pages */
  var overlay = document.querySelector("[data-search-overlay]");
  var openers = document.querySelectorAll("[data-open-search]");
  if (overlay) {
    var input = overlay.querySelector("input");
    var results = overlay.querySelector("[data-search-results]");
    var pages = [
      { title: "Find Professionals", href: "professionals/", hint: "Directory of verified lawyers" },
      { title: "Advisora Impact", href: "pro-bono/", hint: "Free legal assistance" },
      { title: "Apply for Pro Bono Support", href: "pro-bono/apply/", hint: "Step 1 of 4 application" },
      { title: "Register as a Volunteer Lawyer", href: "pro-bono/volunteer/", hint: "Join the volunteer network" },
      { title: "Blog", href: "blog/", hint: "Insights and updates" },
      { title: "About Us", href: "about/", hint: "Why Advisora exists" },
      { title: "Login", href: "login/", hint: "Sign in to your account" },
      { title: "Sign Up", href: "register/", hint: "Create your account" },
      { title: "Privacy Policy", href: "privacy-policy/", hint: "How we handle your information" },
      { title: "Terms of Use", href: "terms-of-use/", hint: "Platform terms" },
      { title: "Data Protection", href: "data-protection/", hint: "Data protection policy" },
      { title: "Code of Conduct", href: "code-of-conduct/", hint: "Professional standards" }
    ];
    /* Resolve relative hrefs against the current page depth */
    var base = document.body.getAttribute("data-base") || "";

    function render(list) {
      if (!list.length) {
        results.innerHTML = '<div class="search-empty">No pages match your search.</div>';
        return;
      }
      results.innerHTML = list.map(function (p) {
        return '<a href="' + base + p.href + '">' + p.title + "<span>" + p.hint + "</span></a>";
      }).join("");
    }
    function open() {
      overlay.classList.add("open");
      input.value = "";
      render(pages);
      setTimeout(function () { input.focus(); }, 30);
    }
    function close() { overlay.classList.remove("open"); }

    openers.forEach(function (b) { b.addEventListener("click", open); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); overlay.classList.contains("open") ? close() : open(); }
      if (e.key === "Escape") close();
    });
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      render(q ? pages.filter(function (p) { return (p.title + " " + p.hint).toLowerCase().indexOf(q) !== -1; }) : pages);
    });
  }

  /* Front-end-only forms: never send data anywhere; show an explanatory note */
  document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = form.querySelector("[data-form-alert]");
      if (box) {
        box.textContent = form.getAttribute("data-demo-form") ||
          "This is a front-end clone with no backend, so nothing was sent or saved. Connect a real API endpoint to make this form live.";
        box.classList.add("show");
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
})();
