# Trash Titans — SameDayJunkRemovalNYC.com (site v2)

Static multi-page site, ready for GitHub Pages. Brand is **Trash Titans**;
domain is **samedayjunkremovalnyc.com** (placeholder until Joe buys it — every
canonical, sitemap, robots.txt, structured-data and internal-link reference
already uses this domain, so no find/replace is needed after purchase).

History note: the old domain the previous domain expired at DreamHost
(Aug 2026) and is not owned, so **no redirect from the old domain is
possible**. All references to it have been removed from the site files.

## Pages
- `/` homepage (estimator, chat/quote, pricing, Promo/Demo videos, gallery)
- `/junk-removal-manhattan/` + Upper East Side, Upper West Side, Harlem,
  Midtown, Chelsea, SoHo, Financial District
- `/junk-removal-queens/`, `/junk-removal-brooklyn/`, `/junk-removal-bronx/`,
  `/junk-removal-staten-island/`
- `sitemap.xml`, `robots.txt`, `CNAME`, `assets/` (CSS, logo, og-image.jpg,
  extracted images, 4 promo videos)

## Upload / connect (GitHub Pages)
1. Buy samedayjunkremovalnyc.com (IONOS $1 first year / $20 renewal, or
   Cloudflare $11.17/yr flat — checked Dec 22, 2026). Use Shannon's email.
2. Push this folder's contents to the GitHub Pages repo root
   (the GitHub Pages repository, branch main). Keep `CNAME` in root.
3. At the registrar, set DNS (delete conflicting A/AAAA/CNAME for @ and www;
   don't touch MX/TXT):
   - A @ → 185.199.108.153
   - A @ → 185.199.109.153
   - A @ → 185.199.110.153
   - A @ → 185.199.111.153
   - CNAME www → sibsoner77.github.io
   - If Cloudflare DNS: proxy OFF (DNS-only, grey cloud) for these records.
4. GitHub repo → Settings → Pages: custom domain samedayjunkremovalnyc.com,
   wait for DNS check to pass, then tick **Enforce HTTPS** (GitHub issues the
   certificate automatically; can take up to ~24h after DNS propagates).
5. Verify https://samedayjunkremovalnyc.com/ and www load, videos play,
   call/text buttons work on a phone.
6. Google Search Console: add Domain property samedayjunkremovalnyc.com,
   verify with the TXT record Google gives you at the registrar, then submit
   https://samedayjunkremovalnyc.com/sitemap.xml. Request indexing for the
   homepage and /junk-removal-manhattan/.
7. Update Google Business Profile website + name (Trash Titans), Yelp, and
   social bios to the new domain.

## Remaining issues / honest limits
- Domain not purchased yet; site is not live or Google-indexed until steps
  above are done. No ranking is claimed or guaranteed.
- Promo videos still show old branding inside the video files and are labeled
  Promo/Demo; redo with Trash Titans branding + Joe's likeness rules when the
  video generation limit resets.
- Google Business Profile still unverified (in-person video needed) and still
  under the old name until updated.
- No reviews/testimonials on site (none invented); add real ones after real
  jobs. Real job photos go in the homepage `#job-gallery` section.
- Ballpark prices are Joe's existing advertised prices; confirm before ads.
- Homepage HTML is ~212 KB after extracting images to assets/ (was 2.3 MB);
  videos are separate files with preload off below the fold.
