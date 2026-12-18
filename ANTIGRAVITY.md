# Project: Kavin Adhithya Educational Trust website
Domain: kavinadhithyaeducationaltrust.in (GoDaddy, owned and controlled by NUERA Digital)
Type: static 4-page site. No build step. Files are in `kavin-site/`.

## Pages
Also: gallery.html (photos list in assets/gallery.js, add one line per photo; shows placeholders until then), projects page is data-driven from assets/projects.js (edit the PROJECTS array only). privacy.html and terms.html (linked in footer on every page). Map and contact info come from CONFIG via `.mapbox` and `data-cinfo` elements.

index.html (Home), about.html (About Us), projects.html (Previous Projects), contact.html (Contact Us + enquiry form + map)
Shared: assets/style.css, assets/main.js (injects header, footer, floating WhatsApp button on every page, handles form)

## Tasks for Antigravity
1. Open `assets/main.js` and fill the CONFIG block: whatsapp, phone, email, address, mapEmbed, sheetUrl.
2. Client content is already filled in (contact, courses, projects, leadership, stats). Still pending from client: logo and photos. When received, add logo in the header (replace the letter box in assets/main.js) and use photos in `assets/img/` (WebP, under 150 KB each). Do not change the numbers without asking NUERA.
3. Google Sheets form: create a Sheet, paste `apps-script.gs` into Extensions > Apps Script, set NOTIFY email, deploy as Web app (Execute as Me, Anyone), paste the /exec URL into CONFIG.sheetUrl. Test with a real submission.
4. Deploy to Cloudflare Pages (project: kavin-trust). Share the `*.pages.dev` preview link with the client. Keep `<meta name="robots" content="noindex">` while on the preview link.
5. AFTER client pays the balance only: add custom domain in Cloudflare Pages, point GoDaddy DNS (or nameservers) to Cloudflare, enable SSL, remove the noindex meta from all 4 pages, submit sitemap to Google Search Console.

## Rules
- Do not hand over Cloudflare, GoDaddy or Apps Script access to the client. NUERA keeps full control.
- Keep it static and fast: no frameworks, no extra libraries. Target Lighthouse 90+ on mobile.
- Keep WhatsApp floating button on all pages. Keep the honeypot field `website` in the form.
- Design tokens: ink #0e2a47, blue #1f5fbf, mint #e4f1ec, sun #f2b01e, paper #fafaf8. Fonts: Bricolage Grotesque (headings), Source Sans 3 (body).

## Optional upgrades if time allows (to raise perceived value)
Add `sitemap.xml`, `robots.txt`, favicon, Open Graph image, JSON-LD EducationalOrganization schema, a courses page later as paid add-on.
