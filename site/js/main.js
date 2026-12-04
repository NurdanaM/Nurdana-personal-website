/* Page behaviour — FR-11, FR-14, NFR-03, NFR-05.
   1. Mobile menu   2. Email reveal   3. Signature line   4. Reveal on scroll
   5. Info panels (subjects)   6. Videos that load only on click (NFR-06)
   Loaded after i18n.js, so window.SiteI18n is available. */
(function () {
  "use strict";

  // Tells the CSS that JavaScript is running (menu and reveal styles depend on it).
  document.documentElement.classList.add("js");

  var i18n = window.SiteI18n;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 1. Mobile menu (FR-11, NFR-03) ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
    var label = toggle.querySelector("[data-menu-label]");
    label.textContent = i18n.t(open ? "menu.close" : "menu.open") || (open ? "Close" : "Menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("site:languagechange", function () {
      setMenu(toggle.getAttribute("aria-expanded") === "true");
    });
    // i18n.js has already run before this file, so set the translated label now (FR-12).
    setMenu(false);
  }

  /* ---------- 2. Email reveal (FR-09, NFR-05) ----------
     The address is built from two parts in config.js only on click. */
  var emailBtn = document.querySelector("[data-email-reveal]");
  var emailOut = document.querySelector("[data-email-output]");

  if (emailBtn && emailOut) {
    emailBtn.addEventListener("click", function () {
      var cfg = window.SITE_CONFIG || {};
      emailOut.textContent = "";
      if (!cfg.emailUser || !cfg.emailDomain) {
        var note = document.createElement("span");
        note.setAttribute("data-i18n", "email.missing");
        note.textContent = i18n.t("email.missing");
        emailOut.appendChild(note);
        return;
      }
      var address = cfg.emailUser + "@" + cfg.emailDomain;
      var link = document.createElement("a");
      link.href = "mailto:" + address;
      link.textContent = address;
      link.className = "text-link";
      emailOut.appendChild(link);
      emailBtn.setAttribute("aria-expanded", "true");
      link.focus();
    });
  }

  /* ---------- 3. Signature line (one dark-red line that draws while scrolling) ----------
     Drawn at the left edge of <main>. Fully drawn and static under reduced motion. */
  var main = document.querySelector("main");
  var svgNS = "http://www.w3.org/2000/svg";
  var line = null;

  function buildLine() {
    var height = Math.max(main.offsetHeight, 200);
    var svg = main.querySelector(".signature");
    if (!svg) {
      svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "signature");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      line = document.createElementNS(svgNS, "path");
      line.setAttribute("pathLength", "1");
      svg.appendChild(line);
      main.prepend(svg);
    }
    svg.setAttribute("viewBox", "0 0 20 " + height);
    svg.style.height = height + "px";
    // A gentle wave: one soft curve every 320 px.
    var d = "M10 0", step = 320, y = 0, side = 1;
    while (y < height) {
      var next = Math.min(y + step, height);
      var seg = next - y;
      d += " C" + (10 + 6 * side) + " " + (y + seg / 3) + " " + (10 + 6 * side) + " " + (y + 2 * seg / 3) + " 10 " + next;
      y = next;
      side = -side;
    }
    line.setAttribute("d", d);
  }

  function drawLine() {
    if (!line) return;
    var progress = 1;
    if (!reduceMotion.matches) {
      var rect = main.getBoundingClientRect();
      var reach = window.innerHeight * 0.65 - rect.top; // how far down the reader is
      progress = Math.min(1, Math.max(0.08, reach / rect.height));
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) progress = 1;
    }
    line.style.strokeDashoffset = String(1 - progress);
  }

  if (main) {
    buildLine();
    drawLine();
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { drawLine(); ticking = false; });
    }, { passive: true });
    // Rebuild when the page height changes (resize, fonts, language switch).
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { buildLine(); drawLine(); }).observe(main);
    } else {
      window.addEventListener("resize", function () { buildLine(); drawLine(); });
    }
    reduceMotion.addEventListener("change", drawLine);
  }

  /* ---------- 4. Reveal on scroll (FR-14) ----------
     Subtle fade and 8 px rise. Off under reduced motion or without IntersectionObserver. */
  var revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 5. Info panels (section 6) ----------
     A button with data-dialog="id" opens <dialog id="id">. Esc and the Close
     button close it; the browser returns focus, and we make sure of it. */
  document.querySelectorAll("[data-dialog]").forEach(function (trigger) {
    var dialog = document.getElementById(trigger.getAttribute("data-dialog"));
    if (!dialog || typeof dialog.showModal !== "function") return;
    trigger.addEventListener("click", function () { dialog.showModal(); });
    dialog.addEventListener("close", function () { trigger.focus(); });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();            // click on the backdrop
    });
    var close = dialog.querySelector("[data-dialog-close]");
    if (close) close.addEventListener("click", function () { dialog.close(); });
  });

  /* ---------- 6. Click-to-load videos (FR-06, NFR-06) ----------
     <div class="video" data-video-id="ID" data-video-start="SECONDS" data-video-title="key">
     becomes a play button plus a plain YouTube link. data-video-start (optional)
     starts the video at the moment where Nurdana appears. The iframe (youtube-nocookie.com) is
     created only after the click, so nothing loads from YouTube before that. */
  document.querySelectorAll(".video[data-video-id]").forEach(function (box) {
    var id = box.getAttribute("data-video-id");
    if (!/^[\w-]{6,20}$/.test(id)) return;
    var titleKey = box.getAttribute("data-video-title");
    var start = parseInt(box.getAttribute("data-video-start"), 10) || 0;
    var startText = Math.floor(start / 60) + ":" + ("0" + (start % 60)).slice(-2);

    var play = document.createElement("button");
    play.type = "button";
    play.className = "video-play";
    var playText = document.createElement("span");
    playText.setAttribute("data-i18n", "video.play");
    playText.textContent = i18n.t("video.play");
    play.appendChild(playText);
    if (titleKey) {
      var title = document.createElement("span");
      title.className = "video-title";
      title.setAttribute("data-i18n", titleKey);
      title.textContent = i18n.t(titleKey) || "";
      play.appendChild(title);
    }
    if (start) {
      var from = document.createElement("span");
      from.className = "video-start label";
      var fromLabel = document.createElement("span");
      fromLabel.setAttribute("data-i18n", "video.start");
      fromLabel.textContent = i18n.t("video.start");
      from.appendChild(fromLabel);
      from.appendChild(document.createTextNode(" " + startText));
      play.appendChild(from);
    }

    var link = document.createElement("a");
    link.className = "text-link";
    link.href = "https://www.youtube.com/watch?v=" + id + (start ? "&t=" + start + "s" : "");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("data-external", "");
    var linkText = document.createElement("span");
    linkText.setAttribute("data-i18n", "video.link");
    linkText.textContent = i18n.t("video.link");
    var hidden = document.createElement("span");
    hidden.className = "vh";
    hidden.setAttribute("data-i18n", "ext.newtab");
    hidden.textContent = " " + i18n.t("ext.newtab");
    link.appendChild(linkText);
    link.appendChild(hidden);

    box.textContent = "";
    box.appendChild(play);
    box.appendChild(link);

    play.addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1" + (start ? "&start=" + start : "");
      // Readable, translated title for screen readers (NFR-03), e.g. "Dance video: Copines".
      frame.title = (titleKey && i18n.t(titleKey)) || i18n.t("video.play") || "Video";
      frame.allow = "autoplay; encrypted-media; picture-in-picture";
      frame.allowFullscreen = true;
      frame.loading = "lazy";
      play.replaceWith(frame);
      frame.focus();
    });
  });
})();
