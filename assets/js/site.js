/* ProdPilot — shared UI behaviour (header, language menu, TRS express). */
(function () {
  "use strict";

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  /* Mobile navigation */
  var toggle = qs("[data-menu-toggle]");
  var mobileNav = qs("[data-mobile-nav]");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.classList.toggle("open", !open);
    });
    qsa("a", mobileNav).forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("open");
      });
    });
  }

  /* Language dropdown */
  var langButton = qs("[data-lang-toggle]");
  var langMenu = qs("[data-lang-menu]");
  if (langButton && langMenu) {
    langButton.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = langMenu.classList.toggle("open");
      langButton.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function () {
      langMenu.classList.remove("open");
      langButton.setAttribute("aria-expanded", "false");
    });
  }

  /* Sticky header elevation */
  var header = qs("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Active nav link for the current page */
  try {
    var current = location.pathname.replace(/\/$/, "/index.html");
    qsa(".main-nav a, .app-nav a").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || href.indexOf("http") === 0) return;
      var clean = href.split("#")[0].replace(/^\.\.\//, "").replace(/^\.\//, "");
      if (clean && (current.endsWith(clean) || (clean === "index.html" && /\/$/.test(location.pathname)))) {
        a.classList.add("is-active");
      }
    });
  } catch (e) { /* no-op */ }

  /* TRS express calculator */
  var calc = qs("[data-trs-calc]");
  if (calc) {
    var fmt = function (v) {
      if (!isFinite(v)) return "—";
      return (Math.round(v * 10) / 10).toFixed(1).replace(".", ",");
    };
    var inputs = qsa("input", calc);
    var update = function () {
      var planned = parseFloat(qs("[data-calc=planned]", calc).value);
      var downtime = parseFloat(qs("[data-calc=downtime]", calc).value);
      var total = parseFloat(qs("[data-calc=total]", calc).value);
      var good = parseFloat(qs("[data-calc=good]", calc).value);
      var cycle = parseFloat(qs("[data-calc=cycle]", calc).value); // seconds per piece
      var running = planned - downtime;
      var availability = planned > 0 ? running / planned : NaN;
      var performance = (cycle > 0 && running > 0 && total > 0) ? (total * cycle / 60) / running : NaN;
      var quality = total > 0 ? good / total : NaN;
      var oee = availability * performance * quality;
      var out = {
        availability: qs("[data-calc-out=availability]", calc),
        performance: qs("[data-calc-out=performance]", calc),
        quality: qs("[data-calc-out=quality]", calc),
        oee: qs("[data-calc-out=oee]", calc),
        note: qs("[data-calc-out=note]", calc)
      };
      if (out.availability) out.availability.textContent = isFinite(availability) ? fmt(availability * 100) + " %" : "—";
      if (out.performance) out.performance.textContent = isFinite(performance) ? fmt(performance * 100) + " %" : "—";
      if (out.quality) out.quality.textContent = isFinite(quality) ? fmt(quality * 100) + " %" : "—";
      if (out.oee) out.oee.textContent = isFinite(oee) ? fmt(oee * 100) + " %" : "—";
      if (out.note) {
        if (!isFinite(oee)) out.note.textContent = "Renseignez les 5 valeurs pour calculer le TRS complet.";
        else if (oee >= 0.85) out.note.textContent = "Niveau world class. Stabilisez et documentez les standards.";
        else if (oee >= 0.70) out.note.textContent = "Bon niveau. Priorisez les arrêts non planifiés et les changements de série.";
        else out.note.textContent = "Potentiel important. Commencez par mesurer les arrêts et les rebuts sur 5 jours.";
      }
    };
    inputs.forEach(function (input) { input.addEventListener("input", update); });
    update();
  }
})();

/* ProdPilot — WhatsApp conversion CTA (fixed, localized, no dependency) */
(function () {
  "use strict";
  if (window.__ppWaLoaded) return;
  window.__ppWaLoaded = true;
  var lang = (document.documentElement.lang || "fr").toLowerCase();
  var labels = { fr: "Diagnostic WhatsApp", ar: "تشخيص عبر واتساب", en: "WhatsApp diagnostic" };
  var msgs = {
    fr: "Bonjour, je souhaite un diagnostic TRS/OEE pour mon usine.",
    ar: "مرحبًا، أرغب في تشخيص TRS/OEE لمصنعي.",
    en: "Hello, I would like a TRS/OEE diagnostic for my factory."
  };
  var key = lang.indexOf("ar") === 0 ? "ar" : lang.indexOf("en") === 0 ? "en" : "fr";
  var a = document.createElement("a");
  a.className = "pp-wa";
  a.href = "https://wa.me/212660090664?text=" + encodeURIComponent(msgs[key]);
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", labels[key]);
  a.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.2-.2-.2-.4-.3z"/></svg><span>' + labels[key] + "</span>";
  function mount() { if (!document.querySelector(".pp-wa")) document.body.appendChild(a); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
