# Project: Kavin Adhithya Educational Trust website
Live preview: https://kavin-trust.pages.dev/
Domain: kavinadhithyaeducationaltrust.in (GoDaddy, owned and controlled by NUERA Digital)
Type: static 7-page site. No build step, no framework.

## IMPORTANT: use the full programme files
Use ALL files from `kavin-site.zip`. The live site is an old version. Replace the whole site with the zip, then re-add the existing photos in `assets/img/` (keep the 4 project photos and the 3 images already used on Home).

## File list (all must be deployed)
- index.html (Home)
- about.html (About Us)
- projects.html (Previous Projects, charts and filter)
- gallery.html (Gallery with filter and photo viewer)
- contact.html (Contact Us, enquiry form, map)
- privacy.html (Privacy Policy)
- terms.html (Terms and Conditions)
- assets/style.css
- assets/main.js (CONFIG, header, footer, floating WhatsApp button, form, map)
- assets/projects.js (project data: edit the PROJECTS array only)
- assets/gallery.js (photo list: edit the PHOTOS array only)
- apps-script.gs (Google Sheets form backend, not deployed to the site)

## Tasks
1. CONFIG in assets/main.js is already filled (WhatsApp 919543356320, phone, email, address, map). Do not change without asking NUERA.
2. Photos: the 4 existing project photos (stage event, group batch, classroom, hands-on training) go to the Gallery page, not the Projects page. For each one: save in assets/img/ (WebP, under 150 KB), add one line in assets/gallery.js, with cat "Skill training" or "Events" and a short title.
   Example: {src:"assets/img/batch.webp", title:"Smarth batch", cat:"Skill training"},
   Allowed cat values: "Skill training", "Radian IAS Academy", "Events", "CSR".
   Do NOT use stock photos with a caption that says they are the trust's real batch.
3. Projects page: no photos needed. It reads assets/projects.js and draws the scheme cards, the year chart and the filter list. If the client corrects any number, change only that row.
4. Google Sheets form: create a Sheet, paste apps-script.gs into Extensions > Apps Script, set NOTIFY email, deploy as Web app (Execute as Me, Anyone), paste the /exec URL into CONFIG.sheetUrl in assets/main.js. Test one real submission.
5. Logo: when the client sends it, add it to the header in assets/main.js (replace the letter box). Not received yet.
6. Test on a real phone: menu, charts, gallery filter, map, WhatsApp button, form.
7. Send NUERA the preview link when done.

## Go-live (ONLY after NUERA confirms client paid the balance)
- Add custom domain in Cloudflare Pages, point GoDaddy DNS to Cloudflare, enable SSL.
- Remove `<meta name="robots" content="noindex">` from all 7 HTML pages.
- Add sitemap.xml and robots.txt, then submit to Google Search Console.

## Rules
- NUERA keeps all control. Do not give Cloudflare, GoDaddy or Apps Script access to the client.
- Do not change numbers or text content without asking NUERA. Numbers are from the client and some are pending confirmation.
- Keep it static and fast. Target Lighthouse 90+ on mobile.
- Keep the floating WhatsApp button on all pages and the hidden `website` field in the form (spam protection).
- Design tokens: ink #0e2a47, blue #1f5fbf, mint #e4f1ec, sun #f2b01e, paper #fafaf8. Fonts: Bricolage Grotesque (headings), Source Sans 3 (body).
