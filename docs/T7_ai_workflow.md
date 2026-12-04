# Task 7: AI Workflow and Agentic Review

Nurdana Mukatay, TSIS #01.

## 1. Tool

**Claude.** First in a chat (context file, first prompt, first two versions on 03 December), then as an agent inside VS Code that worked directly in my project folder (03 to 04 December). The exact prompts and complete answers of the exchanges below are in `03_AI_Evidence.pdf`.

## 2. How I gave context (context engineering)

I tried not to write short, vague prompts. Instead I gave the AI:

- **Requirements:** the assignment PDF and my T1 requirements with IDs (FR, NFR, AC). The AI used these IDs in code comments and commit messages.
- **Facts about me:** a fixed list of facts in the context file, with the rule "never invent facts, ask if something is missing".
- **Constraints:** static site only, no paid services, no frameworks, privacy rules (no grades, phone, address, studio or choreographer names), a list of design things that are not allowed.
- **Repository map and rules:** `AGENTS.md` has the file map, commands, conventions, design and privacy rules and the acceptance checks. Claude read it at the start of every session.
- **Relevant files:** my photos in one folder with a text that says which photo goes where, my corrected Kazakh file, screenshots of the hosting panel when I was stuck.

## 3. AI exchanges

| # | Date (local time) | Type | My prompt (short) | Result | My evaluation |
|---|---|---|---|---|---|
| E0 | 03 Dec | Implementation | Context file + first prompt (Part B) | First version: Home and About, language engine, design | Good base; the design was softer than I wanted, photos were placeholders |
| E1 | 03 Dec 23:25 | Implementation | Add my photos and three Unity projects, change the design | Photos compressed and added, projects written from my notes, stricter fonts and colours | Accepted; I checked every project text against what I really did |
| E2 | 04 Dec 00:09 | Implementation, refactoring | Videos from the moment where I appear, KK → KZ, remove the "NM" box, background less white | Videos start at 1:52 and 1:13, design tokens changed, header fixed on 320 px | Accepted after I looked at it on a small screen |
| E3 | 04 Dec 00:33 | Debugging | "I corrected the Kazakh file, replace it" | Found why Kazakh did not appear (file renamed, pages still loaded the old name); merged my partial file instead of replacing it | The merge was right: my file was only half of the texts |
| E4 | 04 Dec 00:40 | Planning, testing | Check the site against the criteria; what is left in the assignment? | Check against the requirements, list of remaining tasks, hosting and repository plan | Helpful plan; I removed the checkpoint part later because my teacher said it is not needed |
| E5 | 04 Dec 14:14 | Testing, security | Replace the portrait with my new HEIC photo | Converted the photo and found GPS coordinates in it and in one dance photo; removed them | Very useful; I did not know photos keep the location |
| E6 | 04 Dec 22:37–22:56 | Debugging, deployment | Files do not drop into the File Manager; then "done, uploaded" | Made one zip for "Upload & Unzip", checked the live site, added the HTTPS redirect | Worked; I uploaded the `.htaccess` myself |
| E7 | 04 Dec 23:07 | Review, testing | User test is done, finish the rest | Lighthouse, keyboard test, code review against requirements, security, accessibility, maintainability (section 4) | I accepted 3 findings, corrected 1, rejected 1 |

## 4. Agentic code review

**What I asked:** review the code of the site against my requirements (T1), security, accessibility and maintainability, using real checks and not only reading the code.

**What the agent did:** read `index.html`, `js/i18n.js`, `js/main.js`, `js/config.js` and `css/style.css`; ran Lighthouse (mobile) on the deployed site; ran a keyboard test script on all 7 pages; checked the console. I verified every important finding myself (Lighthouse report, the code line, the result after the fix).

### 4.1 Accepted suggestions

| # | Finding | How I verified it | What changed | Result |
|---|---|---|---|---|
| A-1 | The portrait file is 336 KB and 1050×1400 px, but it is never shown wider than 360 px. It is the largest element on the Home page, so it makes the page load slower on phones (NFR-06). | Lighthouse "Improve image delivery": about 296 KB could be saved; CSS `.portrait` has `max-width: 360px` | Exported the portrait at 720×960 (enough for Retina screens), 143 KB, and added `fetchpriority="high"` | Local Lighthouse performance 98, largest image shown after 2.3 s |
| A-2 | Every page asks the server for `favicon.ico`, which does not exist, so there is a 404 error in the console on every page (AC-21 says no console errors). | Lighthouse "Browser errors were logged to the console" with the `favicon.ico` 404 | Added a small `favicon.svg` (my red line and the letter N) and a link to it on all 7 pages | 0 console errors in Lighthouse |
| A-3 | When a video starts, the iframe title is taken from the button text, so a screen reader hears "Play videoDance video: CopinesFrom 1:52" glued together, and it is not translated (NFR-03). | Read `main.js`: `frame.title = play.textContent` | The title now comes from the translated video name | Keyboard test in Kazakh: iframe title "Би бейнесі: Copines" |

### 4.2 Corrected suggestion

| # | Suggestion | Why I changed it | What I did instead |
|---|---|---|---|
| C-1 | Lighthouse and the agent suggested modern image formats (WebP/AVIF) and several sizes of the portrait with `srcset`. | The portrait is at most 360 px wide on every screen, so one JPEG at double size already fits all devices. WebP needs a `<picture>` element with a JPEG fallback and a second set of files to keep updated. For one photo this adds work for little gain. | Kept JPEG, made it the right size (A-1). Most of the saving (336 → 143 KB) came from the size, not the format. |

### 4.3 Rejected suggestion

| # | Suggestion | Why I rejected it | Evidence |
|---|---|---|---|
| R-1 | The header and footer are repeated in all 7 HTML files; generate them with a JavaScript include or a small build step so they are written once. | My requirements say static site, no build step (AGENTS.md). With a JavaScript include, the menu would disappear when JavaScript is off and the pages would not work when opened as local files. There are only 7 pages, `AGENTS.md` has the rule "change all pages together", and my link check (T6, T-05) would find a broken copy. | AGENTS.md "Scope" and "Conventions"; T-05 Pass |

### 4.4 Finding I could not fix (hosting limitation)

Lighthouse on the deployed site showed a slow server answer (about 3.7 s) and an extra redirect. The agent suggested faster hosting or a CDN. This is not possible here: the assignment requires InfinityFree with a free subdomain and nothing paid. The redirect is InfinityFree's own bot check (it adds `?i=1` to the address) and cannot be turned off on the free plan. After the accepted fixes, the deployed score went from 67 and 72 to 82 (Home and Games); locally it is 98. I recorded the rest as a known limitation in T8 and `04_Demo.txt`.

### 4.5 Checked and fine

- **Security:** texts are inserted with `textContent`, never `innerHTML`, so a translation cannot add HTML or scripts; `?lang=` is checked against the list `kk`, `ru`, `en`; the YouTube ID is checked with a pattern; external links have `rel="noopener noreferrer"`; no secrets.
- **Accessibility:** Lighthouse accessibility 100 on Home and Games; all controls reachable with Tab, visible focus, dialogs and the mobile menu close with Esc and give the focus back (T6, T-13).
- **Requirements:** every page from FR-01 to FR-14 is present; the traceability table is in T6.

## 5. My evaluation of working with AI

**What helped.** The AI was fast at the parts that take me the most time: the language engine, the layout for all screen sizes, converting and compressing photos, and checking things I would not check by hand (keys in three files, GPS in photos, focus on every control). Giving it a long context file and `AGENTS.md` worked much better than short prompts. It used my requirement IDs everywhere, which made the traceability table easier.

**What I had to correct.** The first design was softer and more "decorative" than I wanted. The AI's Kazakh was not natural, so I rewrote it. In one project it described a feature I did not build ("pick things up"), and I removed it. It put my name and the name of the AI tool in the footer, which I did not want on the site. It also suggested things that do not fit my constraints (a build step, other hosting).

**What I learned.** The AI does what the context says, so the quality of the result depends on how clear my requirements and rules are. I still have to check every fact, every translation and every important finding myself, because the AI can sound sure and still be wrong.
