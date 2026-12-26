# HomeService Titans

Cloudflare Pages source for the NYC pilot and nationwide provider intake. Use the homeservice-titans branch as a separate deployment. Keep it separate from the Trash Titans main branch.

Run `node build.mjs` and `node test.mjs` with Node 22 or newer. Publish dist with Cloudflare Pages Functions enabled. The test mocks the email service. No external mail is sent.

Set INBOX privately to the operator mailbox, SENDER to a verified Resend sender and RESEND_API_KEY as an encrypted secret. Restrict the key to sending mail. Configure rate limiting on /api/intake. Verify delivery for both forms before launch. Missing configuration returns an error. No customer records go into Git. Set SITE_URL to the final HTTPS origin and rebuild to enable crawling and generate a sitemap.

The eight public-content pages come from pages.json. Legal drafts remain in WordPress. This version collects inquiries for manual review. It has no payment processor, lead distribution, live ZIP database or automatic bookings. Review privacy disclosures and service terms before accepting personal information.
