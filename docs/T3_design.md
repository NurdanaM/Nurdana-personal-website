# Task 3: Software Design and UML

Nurdana Mukatay, TSIS #01. Linked requirements: FR-02, FR-11, FR-12, NFR-01, NFR-07, NFR-10.

The diagram sources are in `docs/diagrams/` as Mermaid files (`.mmd`). They are also copied below, so GitHub shows them as pictures.

## 1. Sitemap

Six main pages and a 404 page. The menu is the same on every page, so every page is one click away from any other page (NFR-02). The diagram shows the content structure, not every menu link.

```mermaid
%% Sitemap (T3). Every page has the same menu, so every page links to every other page.
flowchart TD
    H["Home<br/>index.html"] --> A["About<br/>about.html"]
    H --> J["Journey<br/>journey.html"]
    H --> B["Beyond the Classroom<br/>beyond.html"]
    H --> P["Games & AR/VR<br/>projects.html"]
    H --> L["Looking Ahead<br/>ahead.html"]
    J --> S["5 subject panels<br/>(dialogs)"]
    B --> V["2 YouTube videos<br/>(load on click)"]
    L --> C["Contact + privacy statement"]
    N["404 page"] --> H
```

## 2. Low-fidelity wireframes

I kept the layout the same on all pages: a header with my name, the menu and the language buttons, then numbered sections with a thin line above each one, and the footer. On desktop the section number sits in the left margin; on a phone everything is in one column and the menu becomes a button.

**Desktop (Home)**

```
+--------------------------------------------------------------+
| | Nurdana Mukatay                              KZ | RU | EN   |
| Home  About  Journey  Beyond  Games & AR/VR  Looking Ahead   |
+--------------------------------------------------------------+
| |  INFORMATION SYSTEMS · KBTU                                |
| |  Nurdana Mukatay                          +-------------+  |
| |  A creative mind in a digital world       |             |  |
| |                                           |  portrait   |  |
| |  short intro (3 paragraphs)               |             |  |
| |  More about me                            +-------------+  |
| |  FIND ME: [GitHub] [Instagram] [email: click to reveal]    |
| |------------------------------------------------------------|
| |  01   Two sides:  Creativity  |  Technology                |
+--------------------------------------------------------------+
| footer: privacy note, made with Claude Code      Back to top |
+--------------------------------------------------------------+
  "|" on the left = the thin red signature line
```

**Desktop (content page, e.g. Games & AR/VR)**

```
+--------------------------------------------------------------+
| header + menu (same on every page)                           |
+--------------------------------------------------------------+
|  GAMES & AR/VR                                               |
|  Games and immersive projects                                |
|  lead text                                                   |
|--------------------------------------------------------------|
|  01   Project title                                          |
|       description                                            |
|       WHAT I DID: list                                       |
|       MY ROLE / TOOLS / THIRD-PARTY ASSETS                   |
|       [screenshot]        [screenshot]                       |
|       caption             caption                            |
|--------------------------------------------------------------|
|  02   next project ...                                       |
+--------------------------------------------------------------+
```

**Mobile (360 px)**

```
+------------------------------+
| | Nurdana   KZ RU EN [Menu]  |
+------------------------------+
| +-----------+                |
| | portrait  |                |
| +-----------+                |
| INFORMATION SYSTEMS · KBTU   |
| Nurdana Mukatay              |
| tagline                      |
| intro text                   |
| [GitHub] [Instagram]         |
| [email: click to reveal]     |
|------------------------------|
| 01                           |
| Two sides                    |
| Creativity                   |
| Technology                   |
+------------------------------+
| footer                       |
+------------------------------+
  Menu button opens the list of
  six pages under the header.
```

## 3. Sequence diagram: switching the language

This is the most important mechanism of the site (FR-02, FR-12, NFR-10).

```mermaid
%% Sequence diagram (T3): how the language is chosen and switched (FR-02, FR-12, NFR-10).
sequenceDiagram
    actor V as Visitor
    participant P as Page (HTML)
    participant E as js/i18n.js
    participant D as i18n/kz.js, ru.js, en.js
    participant S as localStorage

    V->>P: opens a page
    P->>E: start
    E->>E: language = ?lang in URL, else saved choice, else English
    E->>D: get texts for this language
    D-->>E: texts (a missing key falls back to English)
    E->>P: fill texts, title, html lang, add ?lang to links
    V->>P: clicks KZ
    P->>E: setLanguage("kk")
    E->>D: get Kazakh texts
    E->>P: update the page without reload
    E->>S: save "kk"
```

## 4. Component diagram

```mermaid
%% Component diagram (T3): files of the static site and what they use.
flowchart LR
    subgraph Hosting["InfinityFree (HTTPS)"]
        Pages["7 HTML pages"]
        CSS["css/style.css"]
        I18N["js/i18n.js<br/>language engine"]
        Main["js/main.js<br/>menu, email, dialogs, videos"]
        Config["js/config.js<br/>email parts, links"]
        Dict["i18n/en.js, ru.js, kz.js<br/>all texts"]
        Img["assets/img<br/>photos, screenshots"]
    end
    LS[("localStorage<br/>in the visitor's browser")]
    GF["Google Fonts<br/>IBM Plex"]
    YT["YouTube nocookie<br/>only after a click"]

    Pages --> CSS
    Pages --> I18N
    Pages --> Main
    Pages --> Img
    I18N --> Dict
    I18N --> LS
    Main --> I18N
    Main --> Config
    Main -.-> YT
    Pages --> GF
```

## 5. Architecture

**Type of site.** A static website: plain HTML, CSS and JavaScript files, no framework, no build step, no backend and no database. InfinityFree only sends the files to the browser, and everything else happens in the browser.

**Pages.** Seven HTML files: `index`, `about`, `journey`, `beyond`, `projects`, `ahead` and `404`. Each page has the same header (name, menu, language buttons) and footer, and only `aria-current="page"` moves to show the current page (FR-11). The content is split into numbered sections.

**Scripts.**
- `js/i18n.js` is the language engine (see below).
- `js/main.js` does the small interactive parts: the mobile menu, the e-mail reveal, the red line on the left, reveal on scroll (turned off with reduced motion, FR-14), the subject dialogs on the Journey page and the click-to-load videos.
- `js/config.js` keeps the e-mail in two parts and the GitHub and Instagram links, so they are in one place.

**Navigation.** Normal links between pages (`about.html` etc.). On phones the menu is hidden behind a "Menu" button; from 1024 px it is always visible. The 404 page links back to Home.

**Language switching.** All texts are in three files: `i18n/en.js`, `ru.js` and `kz.js`, one object of `key: text` per language. In the HTML, each element has `data-i18n="key"` (or `data-i18n-attr` for `alt`, `aria-label` and the meta description). When the page opens, `i18n.js` takes the language from `?lang=` in the address, then from the saved choice, otherwise English. It puts the texts into the page and changes `<title>`, `<html lang>` and the state of the KZ / RU / EN buttons. It also adds `?lang=` to every internal link, so the language stays when you move to another page (AC-02). If a key is missing in Kazakh or Russian, the English text is shown instead, and the English text is also written in the HTML, so the visitor never sees an empty place or a raw key (NFR-10).

**Storage.** There is no database. The only thing saved is the language choice, in the visitor's own browser (`localStorage`, wrapped in try/catch for private mode). No cookies, no analytics, no forms.

**External services.** Google Fonts for the two fonts, and YouTube (youtube-nocookie.com) for the videos, only after the visitor presses play.

## 6. Design decisions and trade-offs

**D-1. Texts in JavaScript files instead of one HTML page per language.**
I could make 21 HTML files (7 pages × 3 languages). Instead there are 7 pages and 3 text files.
*Plus:* the layout exists only once, so a change in the menu or design is made in one place; switching is instant, without reloading; all translations can be compared key by key.
*Minus:* the translations need JavaScript. Without JavaScript the visitor only sees the English text from the HTML. I also chose plain `.js` files instead of JSON, because JSON needs `fetch`, which does not work when the site is opened as a local file.

**D-2. Videos load only after a click.**
Instead of putting YouTube players directly on the page, there is a button "Play video" with the start time, and the player is created only after the click.
*Plus:* the page loads faster (NFR-06) and nothing is sent to YouTube until the visitor decides to watch (privacy). The video starts where I appear (1:52 and 1:13).
*Minus:* one more click, and there is no preview picture, because the YouTube thumbnails are group shots and would also load from YouTube before the click.

**D-3. A static site without a contact form or login.**
*Plus:* nothing to hack, no data stored, free hosting is enough (NFR-05).
*Minus:* visitors cannot send a message from the site; they use e-mail, GitHub or Instagram instead.

**D-4. A simple, strict design instead of a template.**
The first version used serif headings and a warm background. After seeing it, I asked for a stricter look: IBM Plex Sans and IBM Plex Mono, a light grey background and only one accent colour (dark red).
*Plus:* the site looks personal and calm, and the photos stand out.
*Minus:* fonts come from Google Fonts, so the site depends on one external service; if it fails, the browser uses system fonts.

## 7. Reuse and licences

No libraries, frameworks or packages are used; all code was written for this site. The only reused parts are the fonts IBM Plex Sans and IBM Plex Mono (IBM, SIL Open Font License 1.1). The icons are simple inline SVG drawn for the site. Third-party 3D models appear only inside the screenshots of my Unity projects and are credited on the projects page and in `README.md`.
