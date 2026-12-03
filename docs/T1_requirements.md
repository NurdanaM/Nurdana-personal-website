# Task 1: Requirements Baseline and Agile Plan

Software Engineering, TSIS #01: vibe-coded personal website

| Item | Details |
|---|---|
| Student | Mukatay Nurdana |
| Programme | Information Systems, School of Information Technology and Engineering, KBTU (year 3) |
| Course | Software Engineering, Teacher-Supervised Individual Study #01 (TSIS #01) |
| Project | Personal website "A creative mind in a digital world" (Kazakh / Russian / English) |
| Version / date | v1.2, 04 December 2026 (see the change log in section 8) |
| AI-use note | First draft prepared with Claude (Anthropic) on 02 December 2026; reviewed and finalised by me. v1.2 updated with Claude Code after the build. |

## 1. Project overview

### 1.1 Purpose and concept

The project is a personal website that presents me as a person, not only as a student. Its concept is "A creative mind in a digital world": a personal-journal style site that connects my creative background (dance, languages, visual expression) with university education in Information Systems and technical projects. The site is built through a documented vibe-coding workflow with **Claude Code**, then reviewed, tested and published on free InfinityFree hosting.

### 1.2 Target audience and user goals

| Audience | Goals |
|---|---|
| Primary: lecturer and teaching assistants | Verify that the site meets the brief and that requirements, design, code, tests and deployment are traceable. |
| Secondary: classmates, friends and the dance and creative community | Get to know my personality, story and creative work; open my Instagram. |
| Tertiary: future collaborators and employers | See education, selected subjects and projects quickly; find a safe way to make contact. |

### 1.3 Scope (included)

- Six pages: Home, About, Journey, Beyond the Classroom, Games and Immersive (projects), Looking Ahead with Contact and privacy statement.
- Complete Kazakh, Russian and English versions of all essential content, navigation labels, buttons, validation messages and metadata.
- Responsive layout for desktop and mobile; accessible navigation; static site (HTML, CSS, JavaScript).
- Public HTTPS deployment on InfinityFree with a free subdomain.

### 1.4 Exclusions

- Authentication, user accounts, CMS, blog, comments and any server-side form processing.
- Analytics or tracking tools, advertising and paid services (no purchased host or domain).
- Publication of grades, document scans, phone number, home address or other private identifiers.
- Additional languages beyond Kazakh, Russian and English (optional in the brief, not planned).

### 1.5 Constraints

- Individual work; I am responsible for every requirement, design choice and line of submitted code.
- Deadline: 06 December 2026, 23:59:59; no resubmission if the format is wrong or the work is incomplete.
- Free hosting and free subdomain only; no host or domain is bought.
- Truthful content: no invented achievements, skills or professional experience.
- Submission package: 01_Report.pdf, 02 repository link, 03_AI_Evidence.pdf, 04_Demo.txt, sent to the teaching-assistant e-mail with the required subject.

### 1.6 Risks

Likelihood (L) and impact (I): H = high, M = medium, L = low.

| ID | Risk | L | I | Mitigation |
|---|---|---|---|---|
| R-01 | AI usage limits run out before the site is finished. | M | H | One detailed first prompt, then one feature per prompt; keep the static design simple; commit to the repository after each step. |
| R-02 | Kazakh letters or Cyrillic display incorrectly (fonts, encoding). | M | H | Use UTF-8 and fonts that support Kazakh; test on the deployed site. |
| R-03 | Machine-translated text is wrong or misleading. | M | M | I review every translation; untranslated text counts as an incomplete requirement. |
| R-04 | Oversharing, or publishing other people's data without permission. | M | H | Classify every detail as public, private or omitted (T2); ask permission for people shown in photos and videos. |
| R-05 | Copyright problems with photos, videos, icons or fonts. | L | M | Record source and owner of every item; use only own or licensed material. |
| R-06 | Free hosting is slow or temporarily unreachable. | M | M | Test the hosted site early; keep a backup of source files; record hosting limitations as evidence. |
| R-07 | Generated code contains unused packages, fabricated claims or secrets. | M | M | Inspect all generated files; remove unused code and placeholder text; review before commit. |
| R-08 | Limited time: deadline is 06 December 2026, 23:59. | H | H | Two short iterations and a buffer day; Must items first, Should items only if time remains. |
| R-09 | The site looks too similar to another student's site. | L | H | Build around my personal story and own content; do not share or copy prompts or code. |
| R-10 | Embedded videos slow the pages or are blocked. | M | L | Load videos only on request; provide a plain link as a fallback. |

## 2. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Home page shows my name, a short introduction, a portrait and a clearly visible language selector. | Must |
| FR-02 | A visitor can switch between Kazakh, Russian and English from every page; the current page is kept and the chosen language is remembered during the visit. | Must |
| FR-03 | About page presents my personal story, values and interests (creativity, technology, languages, music, travel). | Must |
| FR-04 | Journey page shows a chronological education timeline (school, then KBTU Information Systems) together with achievements and olympiad results. | Must |
| FR-05 | Learning portfolio presents five selected subjects (Enterprise Architecture, Object-Oriented Programming and Design, Augmented and Virtual Reality, Software Engineering, Web Development) with truthful descriptions of what was learned; the team project FilmSpace is mentioned under Web Development and the Smart Campus room checker under Software Engineering. | Must |
| FR-06 | Beyond the Classroom page tells the dance story (2019-2023) with captioned photos and links or embeds of publicly available videos. | Must |
| FR-07 | Games and Immersive page (the projects page) presents three to four Unity AR/VR projects; each states purpose, my role, tools and two to four screenshots, and credits third-party models with their source (a link to Sketchfab, because the exact authors could not be traced). | Must |
| FR-08 | Looking Ahead page presents future study and career interests (game development, AR/VR, independent work) as open directions, not as a fixed career choice. | Must |
| FR-09 | Contact section offers only the corporate e-mail, GitHub and Instagram links. | Must |
| FR-10 | A short privacy statement, available in all three languages, explains what is public on the site and what is deliberately left out. | Must |
| FR-11 | Navigation is consistent on every page and indicates the current page. | Must |
| FR-12 | Every page has a meaningful title, description and correct language attribute for the selected language; every image has alternative text. | Must |
| FR-13 | A friendly "page not found" page exists in three languages and links back to Home. | Should |
| FR-14 | Subtle scroll-reveal animations improve the experience and are disabled for visitors who prefer reduced motion. | Should |

## 3. Non-functional requirements

| ID | Category | Requirement | Verification |
|---|---|---|---|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px wide without horizontal scrolling; checked at 360, 768 and 1366 px. | Browser dev tools, real phone |
| NFR-02 | Usability | Every page is reachable from the navigation in one click; language can be changed in one click; labels are consistent across languages. | Manual test, user test |
| NFR-03 | Accessibility | Target WCAG 2.2 level AA: text contrast of at least 4.5:1, full keyboard use, visible focus, semantic landmarks, alternative text, reduced-motion support. | Lighthouse/axe, keyboard test |
| NFR-04 | Privacy | No phone number, home address, grades, document scans or private identifiers are published; other people's names and photos only with their permission. | Content inventory review (T2) |
| NFR-05 | Security | HTTPS only; no secrets or API keys in the repository or source; no unused packages or scripts; external links use rel="noopener noreferrer"; the site is static with no login and no server-side form processing. | Repository scan, code review |
| NFR-06 | Performance | Each image is compressed to at most 400 KB; videos load only on request; first view loads in about 3 s on a typical mobile connection; Lighthouse performance score target of 85 or higher. | Lighthouse, manual timing |
| NFR-07 | Maintainability | Text content is separated from layout (one translation file per language); consistent file naming; README.md and AGENTS.md present; no dead code or placeholder text. | Repository review |
| NFR-08 | Localization and encoding | UTF-8 is used; language codes kk, ru and en are declared correctly; Kazakh-specific letters display correctly with the chosen fonts on the deployed site. | Deployed-site check |
| NFR-09 | Compatibility | Works in the latest Chrome, Edge, Firefox and Safari on desktop, and in Chrome on Android and Safari on iOS. | Cross-browser test |
| NFR-10 | Reliability | If a translation file fails to load, the page falls back to default-language text and never shows empty areas or raw keys; source files are backed up in the repository. | Failure test, repository |

## 4. User stories and acceptance criteria

Each criterion has a stable ID and is mapped to at least one executed test in Task 6.

| ID | Story | Acceptance criteria (Given / When / Then) |
|---|---|---|
| US-01 | As a visitor, I want to read the site in Kazakh, Russian or English, so that I can understand it in my own language. | **AC-01** Given I am on any page, When I choose another language, Then all text, navigation labels and buttons change to that language and I stay on the same page.<br>**AC-02** Given I chose Russian, When I open another page, Then it is shown in Russian.<br>**AC-03** Given I switch the language, When the page loads, Then the page title and language attribute match the chosen language. |
| US-02 | As a new visitor, I want to see quickly who the owner is, so that I understand the site's purpose in a few seconds. | **AC-04** Given I open the home page, When it loads, Then I see the name, a short introduction, a portrait and the language selector without scrolling on desktop.<br>**AC-05** Given I open the About page, When I read it, Then I find a personal story, values and interests rather than a CV-style list. |
| US-03 | As a lecturer or peer, I want to see the education path and future plans, so that I understand her background and direction. | **AC-06** Given I open the Journey page, When I scroll, Then school and KBTU appear in chronological order together with achievements.<br>**AC-07** Given I read the Journey page, When I look for sensitive data, Then no grades or document scans are shown.<br>**AC-08** Given I open Looking Ahead, When I read it, Then plans are described as open interests (game development, AR/VR, independent work) and not as a fixed career. |
| US-04 | As a lecturer, I want a truthful learning portfolio, so that I can see what the student gained from the courses. | **AC-09** Given I open the subjects section, When I view it, Then five subjects are listed, each with a title and a short description of what was learned.<br>**AC-10** Given I read the descriptions, When I check them, Then no professional experience or unverifiable achievement is claimed. |
| US-05 | As a visitor, I want to explore the dance story, so that I see the creative side of the owner. | **AC-11** Given I open Beyond the Classroom, When it loads, Then a timeline from 2019 appears with captioned photos that have alternative text.<br>**AC-12** Given a video is shown, When I press play, Then it loads only then from a public source and plays. |
| US-06 | As a visitor, I want to see the owner's game and immersive projects, so that I understand her technical and creative skills. | **AC-13** Given I open the Games and Immersive page, When I read a project, Then I see its purpose, the owner's role, tools, two to four captioned screenshots and, for third-party models, their source.<br>**AC-14** Given I click an external link, When it opens, Then it opens in a new tab and does not lead to a private repository. |
| US-07 | As a visitor, I want to contact the owner safely, so that I can reach her without exposing private data. | **AC-15** Given I open the contact section, When I look at it, Then only e-mail, GitHub and Instagram are shown, with no phone number or address.<br>**AC-16** Given I open the privacy statement, When it loads, Then it explains in my language what is public and what is left out. |
| US-08 | As a mobile or keyboard user, I want the site to be usable on my device, so that nothing blocks me. | **AC-17** Given a 360 px wide screen, When I use the navigation, Then the menu collapses into a button and the page has no horizontal scrolling.<br>**AC-18** Given I use only the keyboard, When I press Tab, Then every interactive element is reachable and has a visible focus.<br>**AC-19** Given I use a screen reader, When images are announced, Then each has meaningful alternative text in the current language. |
| US-09 | As a lecturer, I want a working public site, so that I can verify the submission. | **AC-20** Given I open the public URL, When it loads, Then it uses HTTPS with no browser security warning.<br>**AC-21** Given I visit every page in all three languages, When I click links and view media, Then there are no broken essential links or missing assets. |

## 5. Prioritized backlog and iteration plan

Priority uses MoSCoW (Must, Should, Could, Won't).

- **Iteration 1 (02-03 December):** requirements, content and privacy review, design, first AI prompt and first usable version with navigation, Home, About and language switching.
- **Iteration 2 (04-05 December):** remaining pages, media, responsive and accessibility fixes, tests, agentic code review, deployment.
- **06 December (buffer):** launch evidence, reflection, final report and submission before the deadline.

| ID | Backlog item | Linked to | Priority | Iteration |
|---|---|---|---|---|
| B-01 | Requirements baseline approved at Checkpoint #01 | All FR/NFR | Must | 1 |
| B-02 | Content inventory and privacy classification (T2) | FR-04 to FR-10, NFR-04 | Must | 1 |
| B-03 | Sitemap, wireframes and UML diagrams (T3) | FR-11 | Must | 1 |
| B-04 | First AI prompt and first usable version (Home, navigation) | FR-01, FR-11 | Must | 1 |
| B-05 | Language-switching mechanism and KK/RU/EN dictionary for Home and About | FR-02, FR-03, FR-12 | Must | 1 |
| B-06 | Journey page, subjects section and Looking Ahead page | FR-04, FR-05, FR-08 | Must | 2 |
| B-07 | Beyond the Classroom page with approved media | FR-06 | Must | 2 |
| B-08 | Games and Immersive page (Unity projects) | FR-07 | Must | 2 |
| B-09 | Contact section and privacy statement | FR-09, FR-10 | Must | 2 |
| B-10 | Responsive, accessibility and performance fixes | NFR-01, NFR-03, NFR-06 | Must | 2 |
| B-11 | At least 12 tests, traceability table, user test, agentic code review (T6, T7) | All AC | Must | 2 |
| B-12 | Deployment to InfinityFree over HTTPS, launch evidence, reflection (T8) | AC-20, AC-21 | Must | 2, buffer on 06 Dec |
| B-13 | Scroll-reveal animations | FR-14 | Should | 2 |
| B-14 | Friendly 404 page | FR-13 | Should | 2 |
| B-15 | Dark mode or an additional language | - | Could | Not planned |
| B-16 | Login area, CMS, blog | - | Won't | Out of scope |

## 6. Supervision checkpoint log

After each teacher supervision checkpoint, the feedback and the resulting changes to this baseline are recorded here.

| Checkpoint | Date | Teacher feedback | Changes made to requirements or backlog |
|---|---|---|---|
| #01 Requirements approval | (date) | (fill in after the meeting) | (fill in) |
| #02 Design approval | (date) | (fill in after the meeting) | (fill in) |
| #03 Prototype review | (date) | (fill in after the meeting) | (fill in) |
| #04 Quality review | (date) | (fill in after the meeting) | (fill in) |
| #05 Launch review | (date) | (fill in after the meeting) | (fill in) |

## 7. Preliminary traceability map

This map links requirements to stories and acceptance criteria. In Task 6 each criterion gets a test and a result (docs/T6_testing.md).

| Requirement | Story | Acceptance criteria |
|---|---|---|
| FR-01 | US-02 | AC-04 |
| FR-02 | US-01 | AC-01, AC-02 |
| FR-03 | US-02 | AC-05 |
| FR-04 | US-03 | AC-06, AC-07 |
| FR-05 | US-04 | AC-09, AC-10 |
| FR-06 | US-05 | AC-11, AC-12 |
| FR-07 | US-06 | AC-13, AC-14 |
| FR-08 | US-03 | AC-08 |
| FR-09 | US-07 | AC-15 |
| FR-10 | US-07 | AC-16 |
| FR-11 | US-01, US-08 | AC-01, AC-17 |
| FR-12 | US-01, US-08 | AC-03, AC-19 |
| FR-13, FR-14 | - | Verified by tests in T6 (Should items) |
| NFR-01 | US-08 | AC-17 |
| NFR-02 | US-01, US-02 | AC-01, AC-04 |
| NFR-03 | US-08 | AC-18, AC-19 |
| NFR-04 | US-03, US-07 | AC-07, AC-15 |
| NFR-05 | US-06, US-09 | AC-14, AC-20 |
| NFR-06 | US-05 | AC-12 |
| NFR-08 | US-01 | AC-03 |
| NFR-07, NFR-09, NFR-10 | - | No user-facing criterion; verified by repository review, cross-browser and failure tests in T6 |

## 8. Change log

| Version | Date | What changed and why |
|---|---|---|
| v1.0 | 02 Dec 2026 | First baseline. |
| v1.1 | 03 Dec 2026 | The projects page was narrowed to game and immersive (Unity AR/VR) work. FilmSpace and the room checker are only mentioned under their subjects. |
| v1.2 | 04 Dec 2026 | 1) The vibe-coding tool is Claude Code, not Bolt.new, so 1.1, 1.5, R-01, B-04 and the iteration plan were updated. 2) FR-07 and AC-13: I could not find the exact authors of the free 3D models, so they are credited with their source, a link to Sketchfab. 3) Design changed after I saw the first version: stricter fonts (IBM Plex Sans and Mono instead of Noto Serif and Inter), a light grey background, my name instead of the "NM" box, and "KZ" instead of "KK" on the language button. This does not change any requirement, but it is recorded here. |
