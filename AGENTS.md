# AGENTS.md — instructions for AI coding assistants

Personal website of **Nurdana Mukatay** (KBTU, Information Systems, year 3) for
Software Engineering TSIS #01. Concept: "A creative mind in a digital world".
Requirements baseline: `docs/T1_requirements.md` v1.3 (FR-01…FR-14, NFR-01…NFR-10, AC-01…AC-21).
Deadline: 06 December 2026, 23:59.

## Scope
- Static site only: HTML, CSS, vanilla JavaScript. No frameworks, no build step,
  no backend, no login, no analytics, no external scripts, no paid services.
- Six pages + 404: `index.html` (FR-01), `about.html` (FR-03), `journey.html`
  (FR-04, FR-05), `beyond.html` (FR-06), `projects.html` (FR-07), `ahead.html`
  (FR-08, FR-09, FR-10), `404.html` (FR-13).
- Hosting: InfinityFree free subdomain over HTTPS. Upload the contents of `site/`
  (including `.htaccess`) to `htdocs/`. Do not upload `docs/`, this file or the README.

## Commands
- Run locally: open `site/index.html` in a browser (works from `file://`, but the
  YouTube player needs http/https), or run `python3 -m http.server 8000` inside
  `site/` and open http://localhost:8000.
- Phone on the same Wi-Fi: `python -m http.server 8000 --bind 0.0.0.0`, then open
  `http://<computer-IP>:8000` on the phone.
- No install or build step.

## File map
```
AGENTS.md README.md LICENSE   repository root
docs/              report parts (T1 to T8), diagram sources (docs/diagrams/*.mmd), first prompt (docs/ai/), screenshots
site/              the website itself — everything below is inside site/
index.html about.html journey.html beyond.html projects.html ahead.html 404.html
.htaccess          UTF-8 charset, custom 404
css/style.css      all styles; colour/type/space tokens at the top
js/config.js       email parts (user + domain), GitHub, Instagram
js/i18n.js         language engine
js/main.js         menu, email reveal, signature line, reveal on scroll, info dialogs, click-to-load video
i18n/en.js ru.js kz.js   all visible text, one flat object per language
assets/img/        photos and screenshots (≤ 400 KB each), exported from ../Photosforsite/
assets/favicon.svg tab icon
```

## Conventions
- **Text never lives only in HTML.** Every visible string, `aria-label`, `alt`,
  caption, `<title>` and meta description uses `data-i18n="key"` or
  `data-i18n-attr="attr:key; attr2:key2"`, with the English text also written in
  the HTML as a fallback. Add each new key to **all three** files in `i18n/`.
- English is the default and the fallback (NFR-10). Mark uncertain Kazakh with `// REVIEW`.
- Internal links are plain `page.html`; `i18n.js` adds `?lang=` automatically.
- The header, navigation and footer are identical on every page; only
  `aria-current="page"` moves. Change all pages together.
- External links: `target="_blank" rel="noopener noreferrer" data-external` and
  a visually hidden "opens in a new tab" text (NFR-05).
- The email address is never written in HTML; it is built from `js/config.js` on click.
- Images: `loading="lazy"`, `width` and `height`, translated `alt`, ≤ 400 KB (NFR-06).
- Videos: `<div class="video" data-video-id="YOUTUBE_ID" data-video-start="SECONDS" data-video-title="key">`;
  the youtube-nocookie iframe is created only on click and starts at data-video-start.
  No YouTube thumbnails are loaded before the click.
- Comments and commit messages cite requirement IDs, e.g. `feat(journey): timeline (FR-04, AC-06)`.

## Design rules ("paper and ink", strict version since 03 Dec 2026)
- The owner asked for a stricter look and a soft light-grey, slightly warm background
  (not pure white, so photos stand out).
- Colours only from tokens: `--paper #F3F2EF`, `--paper-2 #E8E6E2`, `--ink #1D1E20`,
  `--ink-soft #55575B`, `--rule #D6D3CE`, `--accent #7A1F2B`, `--accent-hover #5E1620`.
- Fonts: IBM Plex Sans (headings and body), IBM Plex Mono (labels, numbers, dates),
  both SIL OFL, via Google Fonts. No serif fonts.
- Brand in the header: the name only, with a 2 px accent rule on its left (no "NM" box).
- Language buttons read KZ / RU / EN; the language code stays `kk` (`lang="kk"`, `?lang=kk`, `window.I18N.kk`); the Kazakh file is `i18n/kz.js`; all Kazakh texts were reviewed and corrected by the owner (04 Dec 2026).
- Left-aligned editorial layout, numbered sections with a hairline, text column ~680 px.
- One signature element: the dark-red line at the left edge (static under reduced motion).
- Do NOT add: gradients, glassmorphism, coloured shadows, dark mode, emoji,
  icon libraries, centred giant hero, card grids with shadows, pill badges,
  parallax, hover animations everywhere, stock phrases ("passionate", "cutting-edge").

## Content and privacy rules
- Only facts confirmed by the owner. Never invent achievements, experience or skills.
- Never publish grades, document scans, phone number, home address, private IDs,
  passwords or keys. Do not name the dance studio or choreographer.
- Other people appear in photos or videos only with their permission (NFR-04).
- Every third-party asset (font, model, texture) is credited with author and licence.

## Acceptance checks before saying "done"
- AC-01–03: switch KK/RU/EN on every page; text, `<title>` and `<html lang>` change; language survives page changes.
- AC-17: at 360 px the menu is a button and there is no horizontal scroll (also check 320, 768, 1366, 1920).
- AC-18: Tab reaches every control with a visible focus; dialogs close with Esc.
- AC-19: every `<img>` has a translated `alt`.
- AC-21: no broken links or missing assets; no console errors.
- No raw keys or empty text in any language; all three `i18n` files have the same keys.

## Status (04 Dec 2026)
- Released: https://nurdana-mukatay.freedev.app (InfinityFree, HTTPS, `.htaccess` redirects http to https). Tag `v1.0`.
- Done: all pages in KZ/RU/EN (all Kazakh texts corrected by the owner), photos, 3 Unity projects,
  2 videos (start at 1:52 and 1:13), favicon, report parts T1 to T8 in `docs/`.
- Facts confirmed by the owner: finished school and entered KBTU in 2024; the site was built with Claude.
- `dance-02.jpg` is the Arbat flashmob (28 June 2022); all participants gave permission before the shoot.
- 3D model credits: exact authors unknown; credited with a link to sketchfab.com (owner's decision).
- Photos must have no metadata (GPS) before publishing; originals live in `../Photosforsite/`.
- The footer has no name of the owner and no name of the AI tool (owner's decision).
- Commits: author Nurdana Mukatay with the GitHub noreply address; no co-author lines.
