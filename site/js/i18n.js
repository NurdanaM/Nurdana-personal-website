/* Language engine — FR-02, FR-12, NFR-08, NFR-10.
   How it works:
   - Texts live in /i18n/kz.js, ru.js, en.js (one flat object per language).
   - In HTML, an element with data-i18n="key" gets its text from the current language.
   - data-i18n-attr="aria-label:key; alt:key2" fills attributes the same way.
   - The English text is also written inside the HTML, so the page still reads
     correctly if JavaScript or a key is missing.
   - The choice is kept in localStorage and in the ?lang= URL parameter,
     and every link to another page of the site carries ?lang=. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "nm-site-lang";
  var dict = window.I18N || {};
  var current = DEFAULT_LANG;

  function isValid(lang) {
    return LANGS.indexOf(lang) !== -1;
  }

  function readStored() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveStored(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: ignore */ }
  }

  function readUrl() {
    try { return new URLSearchParams(window.location.search).get("lang"); } catch (e) { return null; }
  }

  /* Returns the text for a key, falling back to English (NFR-10).
     Returns null if even English is missing, so the HTML fallback stays. */
  function t(key) {
    var table = dict[current] || {};
    if (typeof table[key] === "string" && table[key] !== "") return table[key];
    var en = dict.en || {};
    if (typeof en[key] === "string" && en[key] !== "") {
      if (current !== "en") console.warn("[i18n] missing in " + current + ": " + key);
      return en[key];
    }
    console.warn("[i18n] missing key: " + key);
    return null;
  }

  function applyTexts() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var text = t(el.getAttribute("data-i18n"));
      if (text !== null) el.textContent = text;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length !== 2) return;
        var text = t(parts[1].trim());
        if (text !== null) el.setAttribute(parts[0].trim(), text);
      });
    });
  }

  /* Adds ?lang= to links between pages of this site (e.g. "about.html", "/index.html"). */
  function updateInternalLinks() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var base = a.getAttribute("data-base-href");
      if (base === null) {
        var href = a.getAttribute("href");
        if (!/^\/?[\w-]+\.html([?#].*)?$/.test(href)) return; // only local pages
        base = href.replace(/\?[^#]*/, "");
        a.setAttribute("data-base-href", base);
      }
      var hashAt = base.indexOf("#");
      var path = hashAt === -1 ? base : base.slice(0, hashAt);
      var hash = hashAt === -1 ? "" : base.slice(hashAt);
      a.setAttribute("href", path + "?lang=" + current + hash);
    });
  }

  /* Updates the address bar without reloading. Some browsers block this
     for pages opened as local files; links still carry the language. */
  function updateUrl() {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", current);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch (e) { /* ignore */ }
  }

  function updateSelector() {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-lang") === current));
    });
  }

  function setLanguage(lang) {
    current = isValid(lang) ? lang : DEFAULT_LANG;
    document.documentElement.setAttribute("lang", current);
    applyTexts();
    updateInternalLinks();
    updateSelector();
    saveStored(current);
    updateUrl();
    document.dispatchEvent(new CustomEvent("site:languagechange", { detail: { lang: current } }));
  }

  // Public API used by main.js
  window.SiteI18n = {
    t: t,
    set: setLanguage,
    current: function () { return current; }
  };

  // Language buttons: switch without reload and keep the scroll position.
  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-set-lang]");
    if (!btn) return;
    var y = window.scrollY;
    setLanguage(btn.getAttribute("data-set-lang"));
    window.scrollTo(0, y);
  });

  // Start: URL first, then the saved choice, then English.
  var start = readUrl();
  if (!isValid(start)) start = readStored();
  setLanguage(isValid(start) ? start : DEFAULT_LANG);
})();
