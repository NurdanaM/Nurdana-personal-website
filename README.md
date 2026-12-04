# Nurdana Mukatay — personal website

My personal website for **Software Engineering, TSIS #01** (KBTU, Information Systems, 3rd year).
The idea of the site is "A creative mind in a digital world": it shows my two sides,
creativity (dance) and technology (code, Unity, AR/VR).

- Live site: https://nurdana-mukatay.freedev.app
- Repository: https://github.com/NurdanaM/Nurdana-personal-website
- Languages: Kazakh, Russian, English
- Type: static website (HTML, CSS, JavaScript), no backend, no login, no cookies, no analytics
- Hosting: InfinityFree, free subdomain, HTTPS

## Pages

| Page | File | Requirements |
|---|---|---|
| Home | `site/index.html` | FR-01 |
| About | `site/about.html` | FR-03 |
| Journey (school, KBTU, five subjects) | `site/journey.html` | FR-04, FR-05 |
| Beyond the Classroom (dance) | `site/beyond.html` | FR-06 |
| Games & AR/VR (Unity projects) | `site/projects.html` | FR-07 |
| Looking Ahead (plans, contact, privacy) | `site/ahead.html` | FR-08, FR-09, FR-10 |
| Page not found | `site/404.html` | FR-13 |

## How to run it locally

No install and no build step.

1. Open `site/index.html` in a browser. Everything works, except the YouTube player,
   which needs a real http/https address.
2. Or start a small local server:

   ```
   cd site
   python3 -m http.server 8000
   ```

   and open http://localhost:8000.

## How to deploy

Upload the **contents** of `site/` (with the hidden `.htaccess` file) to the `htdocs/`
folder on InfinityFree, using the File Manager or FTP. The `docs/` folder, `README.md`,
`AGENTS.md` and `LICENSE` are for the repository only, not for the hosting.

## Project structure

```
AGENTS.md          instructions for AI coding assistants (scope, rules, checks)
README.md          this file
LICENSE            licence for the code; my photos and texts are not included
docs/              report parts: T1 requirements, T2 content and privacy,
                   T3 design, T4/T5 implementation and languages, T6 testing,
                   T7 AI workflow and review, T8 launch and reflection;
                   diagrams/ has the Mermaid sources, ai/ the first prompt,
                   screenshots/ the evidence
site/
  *.html           six pages + 404
  .htaccess        UTF-8, the custom 404 page and the redirect to HTTPS
  css/style.css    all styles, colours and fonts are variables at the top
  js/i18n.js       language switching (KZ / RU / EN)
  js/main.js       menu, email reveal, red line, reveal on scroll, dialogs, videos
  js/config.js     email parts, GitHub and Instagram links
  i18n/en.js ru.js kz.js   all texts, one file per language
  assets/img/      my photos and screenshots, each under 400 KB, no GPS data
  assets/favicon.svg  the tab icon
```

## How the languages work

All texts are in `site/i18n/`. In the HTML, elements have `data-i18n="key"`, and
`js/i18n.js` puts the text of the chosen language inside. The English text is also
written in the HTML, so if a file or a key is missing, the page shows English and
never an empty place. The chosen language is saved in `localStorage` and added to
links as `?lang=`, so it stays when you go to another page.

## How I worked

I built the site with **Claude** as my vibe-coding tool. I wrote the
requirements first (docs/T1_requirements.md), then gave the AI my requirements,
facts about me and the design rules as context, and built the site page by page.
After that I added my own photos and project descriptions, changed the design,
corrected the Kazakh texts and checked the result. The rules I gave the AI are in
`AGENTS.md`.

## Credits and licences

| Item | Source | Licence |
|---|---|---|
| Fonts IBM Plex Sans, IBM Plex Mono | IBM, via Google Fonts | SIL Open Font License 1.1 |
| Icons (GitHub, Instagram, email) | simple inline SVG drawn for this site | part of this code |
| Photos of me and screenshots of my Unity projects | my own | all rights reserved |
| Flashmob photo (Arbat, 28 June 2022) | from the flashmob shoot | people in it agreed to publication before the shoot |
| 3D models in my Unity projects | free, publicly available models from [Sketchfab](https://sketchfab.com) | exact authors could not be traced |
| Marshall | character from PAW Patrol (Spin Master); used only in a study project | not mine |
| Dance videos | public YouTube videos, shown with the YouTube player (youtube-nocookie.com) | owned by their publishers |

No other libraries, frameworks or packages are used.

## Licence

The code (HTML, CSS, JavaScript) is under the MIT License, see `LICENSE`.
My photos, my texts about myself and the screenshots are **not** under this licence;
please do not reuse them.
