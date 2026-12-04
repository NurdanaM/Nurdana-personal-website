# Context and first prompt (saved copy)

This is the file I sent to Claude in the chat on 03 December 2026 to get the first version of the site. Part A is the context, Part B is the first prompt. It is saved here as it was prepared; the `<<FILL>>` lines are kept as in the saved file.

---


How to use this file:
1. Open a new chat (Claude, or the vibe-coding platform you chose).
2. Attach the assignment PDF (Lesson 14 - Software Engineering - TSIS 01.pdf) and send this whole file (attach it or paste its text).
3. Before sending, fill every `<<FILL: ...>>` in section 3 marked "before the first prompt" (email, GitHub, Instagram, two course sentences, your FilmSpace role). The Unity project details are needed later, when you ask for the Games and Immersive page.
4. Save the exact text you send as the "initial prompt" (Task 4 requires it).

---

# PART A. CONTEXT FOR THE ASSISTANT

## 1. Your role and working rules

You are helping a student build a personal website for a Software Engineering assignment at KBTU (TSIS #01, vibe-coded personal website). The attached PDF is the primary source for requirements. Do not ignore or replace anything in it.

Rules:
- The student is not an advanced web developer. Explain simply, say where each file goes and what each important part does.
- Work in small steps: one page or one component at a time. Do not dump the whole project at once, except for the first version in Part B.
- Never invent facts about the student. If information is missing, ask. Do not claim professional experience or achievements that are not listed here.
- Do not publish: grades, document scans, phone number, home address, private identifiers, passwords, API keys.
- No paid services. Static site only: HTML, CSS, JavaScript. No frameworks, no build step, no backend, no login, no analytics.
- Everything must work correctly on the first deploy: test before saying "done" (links, language switching, mobile layout, keyboard use).
- At the end of each step, give a short checklist of what to verify and which requirement IDs (FR/NFR/AC) it covers.

## 2. Assignment summary (check against the PDF)

- Personal website, vibe-coded, trilingual (Kazakh, Russian, English), desktop and mobile, public HTTPS link, deployed on InfinityFree (free hosting, free subdomain; nothing bought).
- Must present: education, interests, achievements, completed subjects or learning portfolio, extracurricular activities, future plans.
- Eight tasks: 1 requirements/Agile, 2 content and ethics, 3 design and UML, 4 vibe-coded implementation, 5 three-language experience, 6 testing (at least 12 tests, traceability), 7 AI workflow and agentic review (at least 6 AI exchanges; 3 accepted, 1 corrected, 1 rejected suggestion), 8 deployment and reflection (400 to 600 words).
- Repository with meaningful commits, README.md and AGENTS.md (scope, commands, conventions, acceptance criteria).
- Remove unused code, placeholder text, fabricated claims, exposed secrets, unnecessary packages. Identify and license every reused component (fonts, icons, 3D models).
- Translations must cover all essential content, navigation labels, buttons, validation messages and page metadata. A visitor can switch language from every main page without getting lost.
- Deadline 06 December 2026, 23:59. Submission package: 01_Report.pdf, 02 repository link, 03_AI_Evidence.pdf, 04_Demo.txt.

Task 1 (requirements, v1.1) is already written. Use these IDs in code comments, commit messages and README:
- FR-01 Home: name, short intro, portrait, language selector.
- FR-02 Switch KK/RU/EN from every page; page kept; choice remembered.
- FR-03 About; FR-04 Journey (education timeline, achievements); FR-05 five subjects (FilmSpace mentioned under Web Development, the room checker under Software Engineering); FR-06 Beyond the Classroom (dance, captioned photos, videos); FR-07 Games and Immersive page (three to four Unity AR/VR projects, each with purpose, her role, tools, two to four screenshots, credits for third-party assets); FR-08 Looking Ahead (open directions); FR-09 Contact (email, GitHub, Instagram only); FR-10 privacy statement in 3 languages; FR-11 consistent navigation with current page marked; FR-12 meaningful title, description, correct `lang` per language, alt text on every image; FR-13 friendly 404; FR-14 subtle scroll reveal, off for reduced motion.
- NFR-01 responsive 320 to 1920 px, no horizontal scroll; NFR-03 WCAG 2.2 AA (contrast 4.5:1, keyboard, focus, landmarks); NFR-05 HTTPS, no secrets, external links `rel="noopener noreferrer"`; NFR-06 images at most 400 KB, videos load on request; NFR-07 content separated from layout, README and AGENTS.md; NFR-08 UTF-8 and correct Kazakh letters; NFR-10 fallback if a translation is missing.

## 3. About the owner (truthful source of content)

Fill before the first prompt:
- Corporate email: `<<FILL: kbtu email>>`
- GitHub URL: `<<FILL: https://github.com/...>>`
- Instagram URL: `<<FILL: https://instagram.com/...>>`
- Software Engineering, one sentence about what she liked: `<<FILL>>`
- Enterprise Architecture, one sentence about what she remembers and why it is useful: `<<FILL>>`
- Her role in FilmSpace: `<<FILL>>`

Facts (the only facts allowed on the site):
- Name: Nurdana Mukatay. Third-year student, Information Systems, School of Information Technology and Engineering, Kazakhstan-British Technical University (KBTU).
- Personality: responsible, organized, patient, creative, open to learning. Likes teamwork when people share a common vision. In group projects often takes responsibility for organizing tasks and distributing work.
- Studied English since childhood; enjoys learning languages. Mathematics and physics were among the strongest school subjects.
- Concept: "A creative mind in a digital world". Two sides: creativity and technology. The site must present a person, not only a student or a future IT specialist, and not someone who has already chosen one career path.
- School: KGU "School-Gymnasium No. 177"; graduated with the Altyn Belgi distinction. Do not publish grades or document scans.
- Achievements (confirm wording with the student before publishing):
  - 2018: 1st place, online English olympiad.
  - 2019: 2nd place (team), polyglot olympiad.
  - 2021: participated in a scientific project competition ("Ғылыми жоба") conducted in English; diploma of the 3rd degree, city stage. Topic: `<<FILL or leave out>>`.
  - 2022: diploma of the 3rd degree, English olympiad, district stage, grade 9.
- Dance: part of life since childhood. 2019 to 2023 main journey and studio training. Started developing an Instagram presence and filming dance videos. In 2021 joined a different choreographer who motivated her and helped her see her potential. 28 June 2022: first performance, a flashmob video shoot on Arbat. Took part in several dance video shoots later published on YouTube. Present this as an important part of her story, not as a random hobby. Do not name studios or the choreographer on the site unless the student confirms permission; use neutral wording ("a dance studio", "a choreographer").
- Subjects that gave her something (only these five; describe only what she said):
  - Object-Oriented Programming and Design: first real experience of writing code; enjoyed reading code and drawing diagrams.
  - Web Development: learned several web languages and what each one does; ended with a full team project, FilmSpace, her first group work, which taught responsibility and working with new people.
  - Augmented and Virtual Reality: learned to work in Unity with models, scripts and scene design; has several small projects.
  - Software Engineering: the sentence filled above. The Smart Campus Room Availability Checker (shows room availability, filters by capacity and equipment) may be mentioned here in one line.
  - Enterprise Architecture: the sentence filled above.
- Games and Immersive projects (needed when building that page; three to four Unity AR/VR projects with her own screenshots). For each: `<<FILL: title | what it is | what I did (model, scripts, scene design) | tools | screenshot file names | third-party assets with author and licence>>`.
- FilmSpace and the room checker do NOT get their own project entries and do not need screenshots.
- Interests: dance and music, creative projects and visual expression, technology and digital products, game development and interactive experiences, languages, travel, new ideas and skills.
- Future: still exploring. Interested in game development and immersive technologies (AR/VR). Would like an independent career, possibly freelance or self-employed; values flexibility, independence, travel, working with people who share a vision.

## 4. Site architecture

Six pages, one HTML file each, shared CSS and JS:
1. `index.html` Home: portrait, name, tagline, icon row (GitHub, Instagram, email), short intro, language selector.
2. `about.html` About: story, values, interests and inspiration (music, creativity, travel).
3. `journey.html` Journey: vertical timeline school then KBTU; achievements; five subjects.
4. `beyond.html` Beyond the Classroom: dance story, captioned photos, videos.
5. `projects.html` Games and Immersive: three to four Unity AR/VR projects.
6. `ahead.html` Looking Ahead and Contact: future plans, contact links, privacy statement.
Plus `404.html`.

Suggested structure:
```
/ index.html about.html journey.html beyond.html projects.html ahead.html 404.html
/css/style.css
/js/i18n.js        language engine
/js/main.js        navigation, info panel, email reveal, reveal-on-scroll, line drawing
/js/config.js      links (email parts, GitHub, Instagram)
/i18n/kk.js  ru.js  en.js    all text, one object per language
/assets/img/       photos and screenshots (compressed, at most 400 KB each)
README.md  AGENTS.md  LICENSE
```

## 5. Design direction: "paper and ink", minimal, personal, not a template

Mood: a quiet editorial page, like a well-set journal or a monograph. Expensive through restraint: space, type, one deep colour. It should not look like a typical AI-generated site.

Colour tokens (define as CSS custom properties; all text meets 4.5:1):
- `--paper: #F7F5F2` (light warm background), `--paper-2: #EFEBE5` (rare subtle blocks)
- `--ink: #2A2A2A` (dark grey text), `--ink-soft: #5A5A5A` (secondary text)
- `--rule: #D8D2C9` (hairlines)
- `--accent: #7A1F2B` (dark red) for links, current menu item, icon hover and the signature line; `--accent-hover: #5E1620`
- No other colours. No gradients. No pure black or pure white blocks.

Typography:
- Headings: PT Serif or Noto Serif (both have Cyrillic). Body: Inter or Noto Sans. Small labels (section numbers, dates, captions) in small capitals with letter-spacing.
- Kazakh letters (ә ғ қ ң ө ұ ү һ і) must render in every font used. Test them on the finished site.
- Body 17 to 18 px, line height 1.65, column width about 680 px for text.

Layout:
- Left-aligned, asymmetric, editorial: text in one column; photos and screenshots wider than the text, with a short caption underneath in the label style. Numbered sections ("01", "02") with a hairline above each.
- Header: name or small monogram on the left, six menu items, language selector KK | RU | EN on the right. On phones the menu collapses into a button.
- Journey: timeline with dates in the left margin and text on the right, hairline separators; stacks on mobile.
- Games and Immersive: each project is a section, not a card: title, one paragraph, a small "Role / Tools" definition list, two to four screenshots with captions.
- One signature element only: a thin dark-red line (SVG) at the left edge or under the page title that draws itself as the visitor scrolls, a quiet reference to movement and dance. Under `prefers-reduced-motion` it is fully drawn and static.

Do not do any of this (it reads as a generated template):
- gradients, glassmorphism, glowing or coloured shadows, neon, dark mode by default
- emoji in headings or text, generic icon sets
- a giant centred hero headline, a hero with a gradient or blob background
- grids of identical rounded cards with shadows, pill badges and chips everywhere
- stock phrases like "passionate", "cutting-edge", "journey of a lifetime"
- bouncing, parallax or hover animations on everything

## 6. Interactions (must be accessible and stable)

- Icon links (GitHub, Instagram, email): inline SVG, `--ink-soft` by default; on hover and keyboard focus the icon turns `--accent`, rises 2 px and a small label appears below it. Visible focus outline. Each has a translated `aria-label`.
- Email: not written in the HTML. Show an envelope icon with the label "click to reveal" (translated); on click, build the address from parts in `config.js` and show it as a `mailto:` link.
- Text links: `--accent` colour with an underline that animates in on hover; external links open in a new tab with `rel="noopener noreferrer"`, show a small arrow (CSS) and a visually hidden "opens in a new tab" text.
- Information links: items such as a subject, an achievement or a project can open a short info panel (`<dialog>` element, closes with Esc and a Close button, focus returns to the link). Links to other websites redirect normally.
- Reveal on scroll: subtle fade and 8 px rise, disabled under `prefers-reduced-motion`.
- Nothing may depend on hover only; everything works with keyboard and touch.

## 7. Language engine

- Languages: `kk`, `ru`, `en`. Default: `en`. Order in the selector: KK, RU, EN.
- Every visible string, `aria-label`, image `alt`, caption, `<title>` and meta description comes from `/i18n/<lang>.js` through `data-i18n` attributes. The English text is also placed inside the elements as a fallback.
- Translation files are plain JS (`window.I18N = window.I18N || {}; window.I18N.kk = {...}`), not fetched JSON, so the site also works when opened as a local file.
- Choice is stored in `localStorage` (wrapped in try/catch) and in the `?lang=` URL parameter; opening any page keeps the language; links between pages keep it.
- On switch: update text, `<html lang>`, `<title>`, meta description and selector state (`aria-pressed`) without a page reload or scroll jump.
- If a key is missing in the chosen language, fall back to English and never show raw keys or empty areas (NFR-10).
- Write Kazakh and Russian carefully; mark any translation you are unsure about with a comment `// REVIEW` so the student can check it.

## 8. Code quality

Semantic HTML (`header`, `nav`, `main`, `section`, `footer`, one `h1` per page), skip link, maintainable CSS (custom properties for colours, spacing and type scale), small readable JS, comments with requirement IDs, no unused code or packages, no external scripts. Fonts: Google Fonts is acceptable (cyrillic, cyrillic-ext, latin, latin-ext subsets) with system fallbacks; record the font licences (SIL OFL) in README. Images: `loading="lazy"`, width and height set, compressed. Videos: click-to-load via `youtube-nocookie.com` iframe created on click, with a plain link as fallback.

---

# PART B. FIRST PROMPT (send this after the context above)

Task 4, first version. Use the assignment PDF and the context above as the source of truth.

1. Before writing code, list in 5 to 8 lines what you understood, and ask me about anything missing that blocks you. If nothing blocks you, continue.
2. Build the first usable version as a static site with these files only: `index.html`, `about.html`, `css/style.css`, `js/i18n.js`, `js/main.js`, `js/config.js`, `i18n/kk.js`, `i18n/ru.js`, `i18n/en.js`. Include the shared header with navigation to all six pages (pages not built yet may show a simple "coming soon" state, not a broken link), the language selector, and the footer.
3. Home page (FR-01) and About page (FR-03) with real content from section 3 only, written in a calm, first-person, specific tone, in all three languages. Portrait: a clearly marked placeholder box until I add the photo.
4. Implement the language engine exactly as in section 7, and the icon, link and email-reveal interactions from section 6 on the Home page (FR-02, FR-11, FR-12, NFR-03, NFR-10).
5. Apply the "paper and ink" design from section 5 exactly: the colour tokens, the typography, the editorial layout, the single signature line, and none of the things on the "do not" list. Mobile first; check 360, 768 and 1366 px.
6. Output: the folder structure, then each file in a separate code block with its path, then a short "how to run it" (open `index.html` locally) and a verification checklist mapped to AC-01 to AC-05, AC-17 and AC-18.
7. Do not build other pages yet. Do not add libraries. Do not invent facts.

Afterwards I will ask for the next page, tests, review, README and AGENTS.md one step at a time.
