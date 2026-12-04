# Task 8: Deployment, Launch and Reflection

Nurdana Mukatay, TSIS #01.

## 1. Launch record

| Item | Value |
|---|---|
| Public URL | https://nurdana-mukatay.freedev.app |
| Hosting | InfinityFree, free subdomain `freedev.app`, free SSL certificate (ZeroSSL, valid until 02 Feb 2027) |
| Launch date | 04 December 2026 |
| Repository | https://github.com/NurdanaM/Nurdana-personal-website |
| Release | Git tag `v1.0`; the final commit id is in `04_Demo.txt` |
| How it was uploaded | One zip with the contents of `site/`, uploaded with "Upload & Unzip" in the InfinityFree File Manager into `htdocs/`. `.htaccess` was edited in the File Manager to add the HTTPS redirect. |

## 2. Checks on the public URL

All checks were made on the deployed site, not only locally (details in T6):

- All 6 pages and the 404 page in KZ, RU and EN: translated texts, titles and `<html lang>` (T-01, T-12).
- HTTPS with a valid certificate; `http://` is redirected to `https://` (T-16).
- Kazakh letters display correctly (T-17).
- Videos start only after a click and at the right minute (T-10, checked by me in the browser).
- Mobile layout on a real phone, done by a friend in the user test (T-15, T-18).
- Lighthouse on the deployed Home and Games pages: Performance 82, Accessibility 100, Best practices 100, SEO 100 (T-14).
- A last check of the phone layout found that the menu button was not translated on the first load; fixed before the release (D-11).

## 3. Screenshots

![Deployed Home page in English](screenshots/live_home_en.jpg)

![Deployed Journey page in Kazakh](screenshots/live_journey_kz.jpg)

![Home page on a 390 px phone screen, Russian, after fix D-11](screenshots/home_mobile_ru.jpg)

## 4. Hosting limitations

- **Slow first answer from the server.** On the free plan the server sometimes needs 2–4 seconds to answer, and the first visit goes through InfinityFree's bot check (a short redirect that adds `?i=1` to the address). Because of this, Lighthouse performance on the deployed site is 82, while locally it is 98. It cannot be changed on free hosting.
- **No access for simple bots.** The same bot check means tools like `curl` get a check page instead of my site. Normal browsers are not affected.
- **New domain.** InfinityFree says a new domain can take up to 72 hours to work everywhere. Mine worked the same evening.
- **Limits of the free plan:** daily traffic limits and no e-mail on the domain. A personal site does not need more.

## 5. Reflection

When I started, I thought the hardest part would be the code. It turned out that the hardest part was explaining clearly what I want. My first prompt was long: before it I wrote a context file with my requirements, the facts about me, the design rules and a list of things the AI must not do. Because of that, the first version from Claude already had working language switching and the right structure. But it was still not my site. It had placeholder boxes instead of photos, "soon" labels in the menu, serif fonts and a warm background that looked softer than I wanted.

Most of the changes from the first prompt to the launch were about making the site mine and making it honest. I added my own photos and wrote what I really did in each Unity project. I asked for a stricter design, changed "KK" to "KZ", removed the "NM" box and later the footer line with my name and the name of the AI tool. I rewrote the Kazakh texts myself in two rounds, because the AI translation did not sound natural. I also removed a sentence about a feature that was not in my VR project. Every time, I checked the result in the browser before I agreed.

I verified much more than I planned. There were 19 tests: language switching on every page, the same keys in all three language files, layouts from 320 to 1920 px, links, images, keyboard use, the 404 page and HTTPS. A friend tested the site on her phone without my help. She found the menu button, switched languages and opened the videos, and said the interface was clear and simple. Some problems I would not have found alone: the Kazakh file was not loading after I renamed it, the menu button was cut off on small phones, and my new portrait had GPS coordinates inside the file. The agentic review with Lighthouse found a too heavy portrait, a missing favicon and a video title that a screen reader could not read well. I fixed these, but I did not accept everything. I rejected the idea of a build step for the header, because my site must stay simple and static.

There are still limitations. The free hosting answers slowly on the first visit, so the performance score online is lower than on my computer. The 3D models in my projects are from Sketchfab, but I could not find the exact authors, so I can only link to the source. The site is static, so to change a text I have to edit the language files and upload them again.

The next improvement I would make is a small "Notes" page with short posts about what I learn in Unity, in three languages. I would also try to find the original authors of the 3D models and credit them by name, and I would test the site with more people, not only one friend.

The main thing I learned is that AI makes building faster, but it does not decide for me. I had to know what I wanted, check every fact and translation, and be ready to say no to a suggestion that did not fit.
