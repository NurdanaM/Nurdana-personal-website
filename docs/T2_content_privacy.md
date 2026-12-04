# Task 2: Content, Privacy and Ethics

Nurdana Mukatay, TSIS #01. Linked requirements: FR-04 to FR-10, NFR-04, R-04, R-05.

## 1. Content inventory

All texts exist in three languages: English (`site/i18n/en.js`), Russian (`ru.js`) and Kazakh (`kz.js`).
The facts in the texts come only from me. The AI helped with wording and translation, and I checked the result.

### 1.1 Texts

| Page | Content | Source / owner | KZ | RU | EN |
|---|---|---|---|---|---|
| Home | name, short intro, two sides, links | me | ✓ (checked by me) | ✓ | ✓ |
| About | who I am, languages and school, creativity and technology, interests, values | me | ✓ (checked by me) | ✓ | ✓ |
| Journey | school, olympiads, Altyn Belgi, KBTU (2024–now), five subjects | me | ✓ (checked by me) | ✓ | ✓ |
| Beyond the Classroom | dance story 2019–2023, photos, videos | me | ✓ (checked by me) | ✓ | ✓ |
| Games & AR/VR | three Unity projects: purpose, what I did, role, tools, credits | me | ✓ (checked by me) | ✓ | ✓ |
| Looking Ahead | open directions, contact, privacy statement | me | ✓ (checked by me) | ✓ | ✓ |
| 404, menu, footer, buttons, alt texts, page titles and descriptions | interface texts | me + AI wording | ✓ (checked by me) | ✓ | ✓ |

I corrected the Kazakh texts myself in two rounds: first the menu, footer, Home and About, then all the other pages (Journey, Beyond, Games & AR/VR, Looking Ahead, 404, photo descriptions).

### 1.2 Photos, videos and other external items

| File / item | Where | What it shows | Source and owner | Permission / licence |
|---|---|---|---|---|
| `portrait.jpg` | Home | me | my own photo | mine |
| `dance-01.jpg` | Beyond | me training at the studio (two frames) | my own photo | mine |
| `dance-02.jpg` | Beyond | flashmob on Arbat, 28 June 2022, other dancers and the audience | from the flashmob shoot | everyone in the shoot agreed to publication before filming; no names are given |
| `dance-03.jpg` | Beyond | me in an empty dance hall | my own photo | mine |
| `ar-interactive-1.jpg`, `ar-interactive-2.jpg` | Games & AR/VR | my Unity AR scene "Discover Kazakh Culture" | my own screenshots | mine |
| `ar-foundation-1/2/3.jpg` | Games & AR/VR | my AR Foundation app with the Marshall model | my own screenshots | mine |
| `vr-1.jpg`, `vr-2.jpg` | Games & AR/VR | my VR gallery scene | my own screenshots | mine |
| 3D models in the projects (yurt, horse, dombra, carpet, samovar, Marshall, gallery, gun, bottles) | inside my screenshots | free, publicly available models from Sketchfab | linked to sketchfab.com; exact authors could not be traced |
| Marshall | inside my screenshots | a character from PAW Patrol (Spin Master) | not mine; used only in a study project, not for money |
| 2 dance videos | Beyond | dance shoots where I take part | public YouTube videos by their publishers | not re-uploaded; shown with YouTube's own player (youtube-nocookie.com), only after a click |
| Fonts IBM Plex Sans and IBM Plex Mono | all pages | – | IBM, via Google Fonts | SIL Open Font License 1.1 |
| Icons (GitHub, Instagram, email) | Home | simple line icons | drawn as inline SVG for this site, no icon library | part of the site code |

There are no certificates or document scans on the site.

## 2. Personal details: public, private or omitted

| Detail | Decision | Why |
|---|---|---|
| Full name, university, programme, year | public | needed for the assignment |
| School name (KGU "School-Gymnasium No. 177") | public | it is a public school, needed for "previous high school" |
| Olympiad results, Altyn Belgi | public | my achievements, written without grades or scans |
| Graduation year and KBTU start (2024) | public | needed for the timeline |
| Dance story, photos I chose | public | part of my story, I chose each photo myself |
| Corporate KBTU e-mail | public, but shown only after a click | safe contact; not written in the HTML, so simple bots do not collect it |
| GitHub and Instagram links | public | my public profiles |
| Grades and GPA | omitted | the brief does not allow it |
| Diplomas, certificates, document scans | omitted | they contain private data |
| Phone number, home address, date of birth, ID numbers | omitted | private |
| Personal (non-corporate) e-mail | omitted | not needed, the corporate one is enough |
| Name of the dance studio and of the choreographer | omitted | I did not ask them for permission to be named |
| Names of other dancers | omitted | not needed; their faces appear only in the Arbat photo, with permission |

## 3. Privacy and ethical risk assessment

**Oversharing.** A personal site makes it easy to show too much. I wrote down every detail in the table above before it went on the site and left out anything that can be used to find or identify me outside the internet (address, phone, documents). The email is shown only after a click. The site has no forms, cookies or analytics, so it does not collect data from visitors. The language choice is saved only in the visitor's own browser.

**Copyright.** All photos and screenshots are mine. The Unity projects use free public 3D models from Sketchfab; I could not find the exact authors anymore, so I link to Sketchfab as the source and say this honestly. Marshall is a known cartoon character, so I say whose character it is and that it was used only for study. The dance videos are not copied: they stay on YouTube and are shown with YouTube's player. The fonts have an open licence (SIL OFL).

**False claims.** I only wrote facts I can confirm. I do not claim work experience or skills I do not have. Projects are described as study projects from my AR/VR course. When the AI suggested sentences, I checked that they say only what really happened, for example I removed "pick things up" from the VR project because that was not part of it.

**Bias in generated text.** AI text can sound too perfect or use stock phrases ("passionate", "cutting-edge") and can make me sound more experienced than I am. I asked for a calm, simple tone, banned those phrases in `AGENTS.md`, and rewrote parts that did not sound like me. AI translation into Kazakh was not good enough, so I corrected the Kazakh texts myself.

**Account security.** No passwords, keys or tokens are in the code or in the repository. I keep the passwords for my hosting, GitHub and e-mail accounts to myself and do not put them in the submission or in any file. The site is static, so there is no login or database that can be attacked.

## 4. Contact method

The Looking Ahead page and the Home page offer three ways to contact me: my corporate KBTU e-mail, GitHub and Instagram (FR-09). The e-mail is built from two parts in `js/config.js` only when the visitor clicks "click to reveal". There is no phone number, no address and no contact form.
