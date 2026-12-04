# Task 6: Testing, Security and Quality

Nurdana Mukatay, TSIS #01.

**Status:** the local tests were run on 03–04 December 2026. The site went live on 04 December 2026 at https://nurdana-mukatay.freedev.app, and the deployed checks (T-12, T-16, T-17) were run the same evening. The user test with another person and the phone check were done on 04 December as well.

**Environment for the local tests:** MacBook (macOS), Microsoft Edge (also in headless mode for screenshots and page checks), local server `python3 -m http.server 8000` in `site/`, small Node.js scripts to compare the translation files. Screenshots are kept as evidence for the report.

## 1. Test cases

| ID | What I test | Steps | Expected result | Result | Evidence |
|---|---|---|---|---|---|
| T-01 | Language switching on every page | Open all 7 pages with KZ, RU and EN | Texts, `<title>` and `<html lang>` change to the chosen language | **Pass**: 21 of 21 combinations correct (`lang="kk"`, `"ru"`, `"en"` and translated titles) | page check output, screenshots |
| T-02 | Language stays when moving between pages | Open About in RU, look at all menu links | Every internal link carries `?lang=ru` | **Pass** | page DOM check |
| T-03 | Translations are complete | Script compares the keys of `en.js`, `ru.js`, `kz.js` and every key used in the HTML | Same keys in all three files, no key used in HTML is missing | **Pass**: 226 keys in each file, 0 missing | script output |
| T-04 | Responsive layout | Screenshots at 320, 360, 375, 768, 1366 and 1920 px wide, pages in KZ/RU/EN | No horizontal scrolling, on phones the menu is a button, photos fit the screen | **Pass** after fixing D-02 | screenshots |
| T-05 | Internal links and assets | Script checks that every local `href` and `src` file exists | No missing files | **Pass**: 0 missing | script output |
| T-06 | External links | Open GitHub, Instagram, Sketchfab and both YouTube links; check `target` and `rel` | All open (HTTP 200), all have `target="_blank" rel="noopener noreferrer"` and a hidden "opens in a new tab" text | **Pass** | curl output, code check |
| T-07 | Images | Check every `<img>` for a translated `alt`, `width`, `height`, and the file size | 10 of 10 images have translated alt text, size is set, every file is under 400 KB (largest 341 KB, the portrait), no location data in the files | **Pass** | code check, file list |
| T-08 | No console errors | Open every page in three languages and read the browser console | No errors from the site and no "[i18n] missing" warnings | **Pass** | console log |
| T-09 | Fallback if a translation file is missing (NFR-10) | Happened for real (D-01): the Kazakh file was renamed and the pages could not load it | Pages show English, no empty places, no raw keys | **Pass**: English was shown everywhere | D-01 |
| T-10 | Videos load only on request (AC-12) | Open Beyond, check the page before any click, then press play | Before the click there is no YouTube iframe; after the click the video starts at 1:52 / 1:13 | **Pass**: before the click 0 iframes; on the deployed site both videos started at 1:52 and 1:13 (checked by me and by my friend in T-18) | DOM check, browser check |
| T-11 | Privacy check of the content | Search the HTML and texts for e-mail, phone numbers, grades; read every page | No phone, address, grades or scans; e-mail is not written in the HTML | **Pass** | search output, T2 inventory |
| T-12 | 404 page in three languages | Open `404.html` in KZ, RU, EN | Friendly text in the chosen language and a link to Home | **Pass**: locally and on the deployed site, a wrong address (`/does-not-exist.html`) shows the 404 page in KZ, RU and EN | page check |
| T-13 | Keyboard use (AC-18) | Use only Tab, Shift+Tab, Enter and Esc on every page | Every link and button is reachable, focus is visible, dialogs close with Esc | **Pass**: a script pressed Tab through all 7 pages: every control reached, all with a visible focus; 5 of 5 subject dialogs open with Enter, close with Esc and give the focus back; the mobile menu at 360 px opens with Enter and closes with Esc; the skip link is the first Tab stop; the video starts from the keyboard | keyboard script output |
| T-14 | Lighthouse (performance, accessibility) | Lighthouse 13, mobile, on the deployed Home and Games pages; also on the local server | Performance ≥ 85, Accessibility ≥ 90 | **Partly pass.** Deployed, after the fixes D-08 to D-10: Performance 82, Accessibility 100, Best practices 100, SEO 100 on both pages (before the fixes: Performance 67 and 72, Best practices 96). Local server: 98 / 100 / 100 / 100. Performance online stays under 85 because of the free hosting (bot-check redirect, slow first answer), see T8 | Lighthouse JSON reports |
| T-15 | Browsers and phones (NFR-09) | Open the deployed site in Chrome, Safari, Firefox, and on an Android/iPhone | Same layout and working language buttons | **Pass**: Microsoft Edge (Mac), Safari (Mac, by me), my friend's phone (T-18). Firefox was not tested | browser checks, T-18 |
| T-16 | HTTPS on the public site (AC-20) | Open the public URL with `https://` | Lock icon, no security warning | **Pass**: valid certificate (ZeroSSL, until 02 Feb 2027); `http://` is redirected to `https://` by `.htaccess` (fixed in D-07) | certificate check, browser check |
| T-17 | Kazakh letters on the deployed site (NFR-08) | Open the deployed site in KZ, look for ә ғ қ ң ө ұ ү һ і | All letters display in the site fonts | **Pass**: locally and on the deployed site | `docs/screenshots/live_journey_kz.jpg` |
| T-18 | User test with another person | A friend uses the site on a phone without help: switch language, find the projects, reveal the e-mail, open a video | They manage every task; I write down what was unclear | **Pass**: my friend opened the site on her phone without help. She found the "Menu" button at the top (on a computer the menu is visible at once), switched languages, opened the links and the videos. She said the interface is clear and simple. Nothing was unclear, so no changes were needed | her feedback, written down by me |
| T-19 | No secrets in the repository (NFR-05) | Search the repository for passwords, keys and tokens | Nothing found | **Pass**: only the words "design tokens" in CSS comments | search output |

## 2. Traceability: acceptance criteria → tests

| AC | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 | FR-02, FR-11 | T-01 | Pass |
| AC-02 | FR-02 | T-02 | Pass |
| AC-03 | FR-12, NFR-08 | T-01 | Pass |
| AC-04 | FR-01 | T-04 (Home at 1366 px: name, intro, portrait and language buttons visible without scrolling) | Pass |
| AC-05 | FR-03 | T-18 + content review | Pass |
| AC-06 | FR-04 | T-04 (Journey page), content review | Pass |
| AC-07 | FR-04, NFR-04 | T-11 | Pass |
| AC-08 | FR-08 | content review | Pass |
| AC-09 | FR-05 | content review: 5 subjects with dialogs | Pass |
| AC-10 | FR-05 | T-11, content review (T2, "False claims") | Pass |
| AC-11 | FR-06 | T-07, T-04 | Pass |
| AC-12 | FR-06, NFR-06 | T-10 | Pass |
| AC-13 | FR-07 | T-07, content review | Pass |
| AC-14 | FR-07, NFR-05 | T-06 | Pass |
| AC-15 | FR-09 | T-11 | Pass |
| AC-16 | FR-10 | T-01 (privacy statement on Looking Ahead in 3 languages) | Pass |
| AC-17 | NFR-01 | T-04 | Pass |
| AC-18 | NFR-03 | T-13 | Pass |
| AC-19 | FR-12, NFR-03 | T-07, T-03 | Pass |
| AC-20 | NFR-05 | T-16 | Pass |
| AC-21 | all | T-05, T-06, T-08 locally; T-01, T-12, T-14, T-17 on the deployed site; T-15, T-18 on a phone | Pass |

## 3. Defects found and fixed

| ID | Defect | How I found it | Fix | Status |
|---|---|---|---|---|
| D-01 | After I renamed `kk.js` to `kz.js` (to match the KZ button), all pages still loaded `i18n/kk.js`, so the Kazakh language did not work and English was shown. | My Kazakh corrections did not appear on the site. | Updated the script link on all 7 pages to `i18n/kz.js`. It also showed that the English fallback works (T-09). | Fixed |
| D-02 | After the "NM" box was replaced with my full name, the "Menu" button was cut off on 320 px phones. | Screenshot at 320 px | Smaller gaps and language buttons below 380 px | Fixed |
| D-03 | In Kazakh, the menu said "Алдағы жоспарлар" but the page title and heading said "Алға қарай". | Comparing menu labels with page titles | Same name everywhere | Fixed |
| D-04 | A photo was in HEIC format, which browsers cannot show; two photos were over 400 KB. | File check before adding photos | Converted to JPG and compressed, all files now under 400 KB | Fixed |
| D-05 | The YouTube player shows "Error 153" when the page is opened as a local file (`file://`), because YouTube needs a real web address. | Testing the video player locally | Not a site bug; the README says the player needs http/https. Must be checked on the deployed site (T-10). | Known limitation |
| D-06 | When I changed the Home portrait to a new iPhone photo, I found GPS coordinates in the photo file (also in `dance-01.jpg`). Anyone could download the photo and see where it was taken. | Checking the new photo before publishing | Removed all metadata (Exif) from both files and checked every image again: no location data left | Fixed |
| D-07 | After the upload, the site also opened over plain `http://` without the lock icon. | Checking the deployed site | Added an HTTPS redirect to `.htaccess` and uploaded it again; `http://` now goes to `https://` | Fixed |
| D-08 | The browser asked for `favicon.ico`, which did not exist, so every page had a 404 error in the console (AC-21). | Lighthouse (agentic review, T7 A-1 to A-3) | Added `assets/favicon.svg` and a link to it on all 7 pages | Fixed |
| D-09 | The portrait was 336 KB and 1050×1400 px but is shown at most 360 px wide, so the Home page loaded slower on phones (NFR-06). | Lighthouse "image delivery" | Exported at 720×960, 143 KB, with `fetchpriority="high"` | Fixed |
| D-10 | The video iframe title was the button text glued together ("Play videoDance video: Copines…") and not translated (NFR-03). | Code review of `main.js` | The title is now the translated video name | Fixed |
| D-11 | On the first load of a page in Kazakh or Russian, the phone menu button still said "Menu" in English; it was translated only after a click. `i18n.js` runs before `main.js`, so `main.js` missed the first language event. | Screenshot of the deployed site on a 390 px phone screen | `main.js` now sets the translated label when it starts; checked on 3 pages × 3 languages: Мәзір / Меню / Menu | Fixed |

## 4. Security and dependability review

- **HTTPS:** the site will be served only over HTTPS on InfinityFree (free SSL certificate). To check: T-16.
- **Input validation:** the site has no forms and no user input. The only inputs are the `?lang=` parameter, which is checked against the list `kk`, `ru`, `en`, and the YouTube video ID, which is checked with a pattern before use.
- **Secrets:** no passwords, keys or tokens in the code or the repository (T-19). The e-mail is not written in the HTML.
- **Authentication:** not used (out of scope), so there are no accounts to protect.
- **External links:** `rel="noopener noreferrer"`, so other sites cannot control my page.
- **Hosting:** the free plan answers slowly on the first visit and uses a bot check with a short redirect; this lowers the online performance score but does not break anything (T-14, T8).
- **Graceful failure:** missing translation → English (T-09); no JavaScript → English text from the HTML; YouTube blocked → the plain "Watch on YouTube" link still works; Google Fonts blocked → system fonts.
- **Backup:** the whole source is in the Git repository on GitHub; the original photos are kept on my computer.
