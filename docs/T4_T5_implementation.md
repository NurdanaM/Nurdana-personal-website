# Task 4: Vibe-coded Implementation and Task 5: Three Languages

Nurdana Mukatay, TSIS #01.

## Task 4. Vibe-coded implementation

### 4.1 Tool and way of working

I used **Claude** as my AI coding assistant. I worked in two stages:

1. **First prompt and first versions (03 December):** in a Claude chat. I wrote one long context file before the first prompt: my requirements (T1 IDs), the facts about me that the AI is allowed to use, the site structure, the design direction, the interaction rules and the language engine. The first prompt itself is Part B of that file.
2. **Everything after that (03 to 04 December):** Claude working directly in my project folder in VS Code. It could read and edit the files, run a local server, take screenshots in a headless browser and run checks. I gave the instructions, checked the results in the browser and decided what stays.

The exact context and first prompt are saved in `docs/ai/initial_prompt.md`.

### 4.2 First prompt (exact text of Part B)

> Task 4, first version. Use the assignment PDF and the context above as the source of truth.
>
> 1. Before writing code, list in 5 to 8 lines what you understood, and ask me about anything missing that blocks you. If nothing blocks you, continue.
> 2. Build the first usable version as a static site with these files only: `index.html`, `about.html`, `css/style.css`, `js/i18n.js`, `js/main.js`, `js/config.js`, `i18n/kk.js`, `i18n/ru.js`, `i18n/en.js`. Include the shared header with navigation to all six pages (pages not built yet may show a simple "coming soon" state, not a broken link), the language selector, and the footer.
> 3. Home page (FR-01) and About page (FR-03) with real content from section 3 only, written in a calm, first-person, specific tone, in all three languages. Portrait: a clearly marked placeholder box until I add the photo.
> 4. Implement the language engine exactly as in section 7, and the icon, link and email-reveal interactions from section 6 on the Home page (FR-02, FR-11, FR-12, NFR-03, NFR-10).
> 5. Apply the "paper and ink" design from section 5 exactly: the colour tokens, the typography, the editorial layout, the single signature line, and none of the things on the "do not" list. Mobile first; check 360, 768 and 1366 px.
> 6. Output: the folder structure, then each file in a separate code block with its path, then a short "how to run it" (open `index.html` locally) and a verification checklist mapped to AC-01 to AC-05, AC-17 and AC-18.
> 7. Do not build other pages yet. Do not add libraries. Do not invent facts.

### 4.3 First usable output

The first usable version (v1, 03 December, 13 files) had Home and About in three languages, the language engine, the menu with "soon" labels for pages that were not built yet, the email reveal and the red signature line. The portrait was a placeholder box.

![First usable version, Home page, 03 December 2026](screenshots/v1_first_version_home.jpg)

Version 2 (the same evening) added the other pages: Journey, Beyond the Classroom, Games & AR/VR, Looking Ahead and 404. This version is the first commit in my repository (`e74e84c`).

### 4.4 What changed after the first output

| What I saw | What I asked for / did | Commit |
|---|---|---|
| Serif headings looked too soft, the background too warm | Stricter fonts (IBM Plex Sans and Mono), light grey background, my name instead of the "NM" box, "KZ" instead of "KK" | `ec386ca` |
| Placeholders for photos and projects | Added my own photos, three Unity projects with my descriptions, two dance videos that start where I appear | `66baf9f` |
| Kazakh text sounded like machine translation | Corrected the Kazakh texts myself, in two rounds | `8a84be9`, `02803fa` |
| New portrait photo from my phone | Converted HEIC to JPG and found GPS coordinates in the file, removed them | `78dc348` |
| Footer had my name and the name of the AI tool | Replaced it with a neutral project note | `e34844c` |
| One project screenshot was not good | Removed it, kept one | `3848a31` |
| Site opened over plain http too | HTTPS redirect in `.htaccess` | `6a5550d` |
| Lighthouse and code review findings | Lighter portrait, favicon, translated video title (see T7) | `cc345a0` |

### 4.5 Code structure

- **Semantic HTML:** `header`, `nav`, `main`, `section`, `footer`, one `h1` per page, a skip link, `<dialog>` for the subject panels.
- **CSS:** one file, `css/style.css`. Colours, fonts and spacing are custom properties at the top, so the design change on 03 December was mostly a change of tokens.
- **JavaScript:** three small files without libraries: `i18n.js` (languages), `main.js` (menu, email reveal, signature line, reveal on scroll, dialogs, videos), `config.js` (email parts and links).
- **Content is separate from layout:** all visible texts are in `i18n/en.js`, `ru.js` and `kz.js`. The HTML only has keys and the English fallback.

### 4.6 Repository

The repository is https://github.com/NurdanaM/Nurdana-personal-website. It has meaningful commits with requirement IDs in the messages, a `README.md` (how to run, deploy, structure, credits), an `AGENTS.md` (scope, commands, conventions, design and privacy rules, acceptance checks for the AI) and a `LICENSE` (MIT for the code only, my photos and texts are not included).

### 4.7 Cleaning the generated code

I checked the generated files before the release:

- **Placeholder text removed:** the portrait placeholder box, the "soon" labels in the menu, the placeholder texts for photos, videos and projects, and the unused translation keys for them (`nav.soon`, `placeholder.*`, `proj.tbd*`, `home.portrait`).
- **Unused code removed:** the CSS for the "NM" box and the placeholders.
- **Fabricated claims removed:** for example "pick things up" in the VR project, because that was not part of my project. Every fact on the site is from me (see T2).
- **Secrets:** none in the code or the repository (T6, T-19). The email is built from two parts in `config.js` only on click.
- **Packages:** none. No frameworks, no npm packages, no build step. The only external resources are Google Fonts and, after a click, the YouTube player.

## Task 5. Three-language experience

### 5.1 What is translated

Everything a visitor sees or hears is in Kazakh, Russian and English: all page texts, menu labels, buttons, the 404 page, the email messages ("click to reveal", "email address is not added yet"), image `alt` texts, captions, `aria-label`s, page titles and meta descriptions. Each language file has the same 224 keys; a script checks this (T6, T-03). The site has no forms, so there are no form validation messages.

### 5.2 Switching without getting lost

The KZ / RU / EN buttons are in the header of every page. Switching changes the text, `<title>`, meta description and `<html lang>` at once, without a reload and without jumping to the top. The choice is saved in the browser and added to every internal link as `?lang=`, so the language stays when you go to another page. If a key is missing, the English text is shown, never a raw key (NFR-10).

The structure is the same in all three languages, and the menu labels match the page headings (I fixed one mismatch in Kazakh, D-03).

### 5.3 My own review of the translations

The AI wrote the first Kazakh and Russian texts. The Kazakh text often sounded like a direct translation from English. I corrected it myself in two rounds:

1. **03 December:** menu, footer, Home and About.
2. **04 December:** all other pages, photo and project descriptions, the 404 page.

After the second round there are no `// REVIEW` marks left in `kz.js`. The AI checked only that my file still had all keys and that nothing broke.

### 5.4 Language and encoding

- Every page has `<meta charset="UTF-8">`, and `.htaccess` sets `AddDefaultCharset UTF-8` on the hosting.
- `<html lang>` is `kk`, `ru` or `en` (the button shows "KZ", but the language code stays the standard `kk`).
- IBM Plex Sans has all Kazakh letters (ә ғ қ ң ө ұ ү һ і). I checked them on the deployed site (T6, T-17, `docs/screenshots/live_journey_kz.jpg`).
