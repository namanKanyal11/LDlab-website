/* ==========================================================================
   Learning and Decisions Lab (LDL) — Shared Layout & Theme Engine
   Requires <body data-root="./" data-page="home"> (adjust data-root per depth:
   "./" at root, "../" in subpages, "../../" in people/pi/index.html).
   ========================================================================== */

(function () {
  "use strict";

  const THEME_KEY = "ldl-theme";

  const NAV_ITEMS = [
    { id: "home", label: "Home", href: "" },
    { id: "research", label: "Research", href: "research/" },
    { id: "people", label: "People", href: "people/" },
    { id: "publications", label: "Publications", href: "publications/" },
    { id: "demo", label: "RL Demo", href: "demo/" },
    { id: "gallery", label: "Gallery", href: "gallery/" },
    { id: "contact", label: "Contact", href: "contact/" }
  ];

  // Read global LAB_DATA safely (const in data.js creates a lexical binding, not window.LAB_DATA)
  const DATA = typeof LAB_DATA !== "undefined" ? LAB_DATA : {};
  if (typeof LAB_DATA === "undefined") {
    console.warn(
      "[LDL] LAB_DATA was not found. Make sure data.js is loaded before layout.js and has no syntax errors."
    );
  }

  const META = Object.assign(
    {
      labName: "Learning and Decisions Lab",
      shortName: "LDL",
      institute: "Indian Institute of Science Education and Research, Bhopal",
      instituteShort: "IISER Bhopal",
      email: "pi@iiserb.ac.in",
      locationLines: ["[Room XXX, Academic Building]", "IISER Bhopal, Bhauri, MP 462066"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=IISER+Bhopal+Bhauri+Madhya+Pradesh+462066",
      joinFormUrl: "#",
      githubUrl: "#",
      lastUpdated: "December 2026"
    },
    DATA.meta || {}
  );

  // Normalize data-root so relative URLs work everywhere (Live Server, GitHub project URL, custom domain)
  const rawRoot = (document.body.getAttribute("data-root") || "./").trim();
  const ROOT = rawRoot === "" ? "./" : rawRoot.endsWith("/") ? rawRoot : rawRoot + "/";
  const CURRENT_PAGE = (document.body.getAttribute("data-page") || "").trim().toLowerCase();

  function resolve(path) {
    if (!path) return ROOT;
    if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
    return ROOT + path.replace(/^\.\//, "");
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isPlaceholderUrl(url) {
    if (!url) return true;
    const trimmed = String(url).trim();
    return trimmed === "" || trimmed === "#" || trimmed.startsWith("[");
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || "").trim());
  }

  // ---------- Theme Handling (Paper & Cobalt <-> Midnight Policy) ----------
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === "dark" || saved === "light" ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function getPreferredTheme() {
    const saved = getSavedTheme();
    if (saved) return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeToggleButtons(theme) {
    const label = theme === "dark"
      ? "Switch to Paper & Cobalt (light mode)"
      : "Switch to Midnight Policy (dark mode)";
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function setTheme(theme, persist) {
    const normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, normalized);
      } catch (e) {
        /* ignore storage failures in private mode */
      }
    }
    updateThemeToggleButtons(normalized);
    window.dispatchEvent(new CustomEvent("ldl:themechange", { detail: { theme: normalized } }));
  }

  function toggleTheme() {
    setTheme(getTheme() === "dark" ? "light" : "dark", true);
  }

  // Sync theme attribute immediately if the inline <head> snippet wasn't present
  setTheme(getPreferredTheme(), false);

  // Follow OS theme changes only when the visitor hasn't chosen manually
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = function (e) {
      if (!getSavedTheme()) {
        setTheme(e.matches ? "dark" : "light", false);
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", handleSystemChange);
    } else if (mq.addListener) {
      mq.addListener(handleSystemChange);
    }
  }

  // ---------- Toast Notification ----------
  let toastEl = null;
  let toastTimer = null;

  function showToast(message, durationMs) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, durationMs || 2600);
  }

  function copyText(text, successMsg) {
    const done = function () {
      showToast(successMsg || "Copied to clipboard.");
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        done();
      } catch (e) {
        showToast("Could not copy automatically — please copy manually.");
      }
      document.body.removeChild(area);
    }
  }

  // ---------- Inline Adaptive Logo & Icons ----------
  function logoSvg() {
    return (
      '<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">' +
      '<rect width="64" height="64" rx="14" style="fill: var(--accent);"/>' +
      '<path d="M32 11v42M11 32h42" stroke="rgba(255,255,255,0.22)" stroke-width="1.6"/>' +
      '<circle cx="20" cy="44" r="4.8" style="fill: var(--start);"/>' +
      '<path d="M20 39V26Q20 20 26 20H35" fill="none" style="stroke: var(--accent-contrast);" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M31 14L38 20L31 26" fill="none" style="stroke: var(--accent-contrast);" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="45" cy="20" r="6" style="fill: var(--reward);"/>' +
      "</svg>"
    );
  }

  const SUN_ICON =
    '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>' +
    "</svg>";

  const MOON_ICON =
    '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
    "</svg>";

  const MENU_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 7h16M4 12h16M4 17h16"/>' +
    "</svg>";

  // ---------- Build Navbar ----------
  function renderHeader() {
    let header = document.getElementById("site-header");
    if (!header) {
      header = document.createElement("header");
      header.id = "site-header";
      document.body.prepend(header);
    }
    header.className = "site-header";

    const linksHtml = NAV_ITEMS.map(function (item) {
      const isActive = CURRENT_PAGE === item.id;
      return (
        '<li><a href="' +
        escapeHtml(resolve(item.href)) +
        '"' +
        (isActive ? ' class="is-active" aria-current="page"' : "") +
        ">" +
        escapeHtml(item.label) +
        "</a></li>"
      );
    }).join("");

    header.innerHTML =
      '<div class="progress-bar" id="scroll-progress" aria-hidden="true"></div>' +
      '<div class="container nav-inner">' +
      '  <a class="brand" href="' + escapeHtml(resolve("")) + '">' +
      logoSvg() +
      '    <span class="brand-text">' +
      '      <span class="brand-name">' + escapeHtml(META.labName) + "</span>" +
      '      <span class="brand-sub">' + escapeHtml(META.instituteShort) + "</span>" +
      "    </span>" +
      "  </a>" +
      '  <nav aria-label="Primary navigation">' +
      '    <ul class="nav-links">' + linksHtml + "</ul>" +
      "  </nav>" +
      '  <div class="nav-actions">' +
      '    <button type="button" class="icon-btn theme-toggle" aria-label="Toggle color theme">' +
      SUN_ICON + MOON_ICON +
      "    </button>" +
      '    <button type="button" class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">' +
      MENU_ICON +
      "    </button>" +
      "  </div>" +
      "</div>" +
      '<nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation">' +
      "  <ul>" + linksHtml + "</ul>" +
      "</nav>";

    // Bind theme switcher
    header.querySelector(".theme-toggle").addEventListener("click", toggleTheme);
    updateThemeToggleButtons(getTheme());

    // Bind mobile menu drawer
    const menuBtn = header.querySelector(".menu-toggle");
    const mobileNav = header.querySelector("#mobile-nav");

    function closeMenu() {
      mobileNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
    }

    menuBtn.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        closeMenu();
        menuBtn.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (mobileNav.classList.contains("is-open") && !header.contains(e.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  // ---------- Build Footer ----------
  function renderFooter() {
    let footer = document.getElementById("site-footer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.id = "site-footer";
      document.body.appendChild(footer);
    }
    footer.className = "site-footer";

    const addressHtml = (META.locationLines || [])
      .map(function (line) {
        return escapeHtml(line);
      })
      .join("<br>");

    const quickLinksHtml = NAV_ITEMS.map(function (item) {
      return (
        '<li><a href="' +
        escapeHtml(resolve(item.href)) +
        '">' +
        escapeHtml(item.label) +
        "</a></li>"
      );
    }).join("");

    const githubLink = isPlaceholderUrl(META.githubUrl)
      ? '<li><a href="' + escapeHtml(resolve("contact/")) + '">GitHub Organization (coming soon)</a></li>'
      : '<li><a href="' + escapeHtml(META.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub Organization ↗</a></li>';

    const joinLink = isPlaceholderUrl(META.joinFormUrl)
      ? '<li><a href="' + escapeHtml(resolve("contact/")) + '">Join the Lab</a></li>'
      : '<li><a href="' + escapeHtml(META.joinFormUrl) + '" target="_blank" rel="noopener noreferrer">Join the Lab (Form) ↗</a></li>';

    footer.innerHTML =
      '<div class="container">' +
      '  <div class="footer-grid">' +
      "    <div>" +
      '      <h3 class="footer-heading">' + escapeHtml(META.labName) + "</h3>" +
      '      <p style="margin-bottom:0.5rem;">' + escapeHtml(META.institute) + "</p>" +
      '      <p class="muted" style="font-size:0.86rem;">' + addressHtml + "</p>" +
      "    </div>" +
      "    <div>" +
      '      <h3 class="footer-heading">Explore</h3>' +
      '      <ul class="footer-links">' + quickLinksHtml + "</ul>" +
      "    </div>" +
      "    <div>" +
      '      <h3 class="footer-heading">Connect</h3>' +
      '      <ul class="footer-links">' +
      '        <li><a href="mailto:' + escapeHtml(META.email) + '">' + escapeHtml(META.email) + "</a></li>" +
      githubLink +
      joinLink +
      '        <li><a href="' + escapeHtml(META.mapsUrl) + '" target="_blank" rel="noopener noreferrer">Campus Map ↗</a></li>' +
      "      </ul>" +
      "    </div>" +
      "  </div>" +
      '  <div class="footer-bottom">' +
      "    <span>© " + new Date().getFullYear() + " " + escapeHtml(META.labName) + ", " + escapeHtml(META.instituteShort) + ".</span>" +
      '    <span class="mono">Last updated: ' + escapeHtml(META.lastUpdated) + "</span>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Episode-Progress Scroll Bar ----------
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    let ticking = false;
    function updateBar() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + "%";
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateBar);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateBar);
    updateBar();
  }

  // ---------- Public Helpers for All Pages ----------
  window.LDL = {
    root: ROOT,
    resolve: resolve,
    escapeHtml: escapeHtml,
    isPlaceholderUrl: isPlaceholderUrl,
    isExternalUrl: isExternalUrl,
    getTheme: getTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    copyText: copyText,
    showToast: showToast
  };

  renderHeader();
  renderFooter();
  initScrollProgress();
})();