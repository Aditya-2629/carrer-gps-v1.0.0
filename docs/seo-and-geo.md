# Crafture Career GPS: search configuration

The marketing page is rendered to HTML by Next.js. Its headings, plan details and FAQ answers are available before JavaScript runs. The 3D map is an enhancement with an immediate image fallback.

## Domain configuration

Set `NEXT_PUBLIC_SITE_URL` to the actual public marketing origin before building for production. The current fallback is `https://careergps.io`; this repository does not verify ownership or deployment at that domain. See `.env.example`.

`src/content/site.js` supplies that origin to canonical links, Open Graph URLs, organization data, `robots.txt` and `sitemap.xml`. `NEXT_PUBLIC_APP_URL` independently controls the assessment destination.

## Implemented metadata

- The homepage title and description describe the resume and LinkedIn check.
- Open Graph and Twitter cards use `/assets/images/career-check-preview.jpg`, a 1200 × 630 image featuring the original Crafture logo and terrain.
- The homepage contains an Organization, SoftwareApplication and FAQPage JSON-LD graph. FAQ answers come from the same source as the visible accordion, `src/content/faqs.js`.
- The application offers match the default monthly prices shown on the page. No aggregate rating or invented review count is included.
- `robots.txt` allows crawling and links to the sitemap. Unknown routes return a 404 with `noindex` and do not inherit homepage structured data.
- Local fonts and reserved illustration dimensions limit layout shifts. WebGL loads separately; the closing scene loads near the viewport. Both scenes stop rendering at rest.

## Production verification still required

After deploying to the confirmed domain, inspect the live canonical, sitemap, robots file, social image and assessment links. Submit the sitemap and inspect the homepage in Google Search Console. Run the Rich Results Test against the public URL and collect real-user Core Web Vitals.

Valid structured data does not guarantee a special search appearance, indexing, rankings, or AI-search citations. In particular, Google's software-app rich-result requirements include a qualifying rating or review; this implementation deliberately does not manufacture one. FAQ rich results also have restricted eligibility.

References: [Google software-app documentation](https://developers.google.com/search/docs/appearance/structured-data/software-app), [Google FAQ documentation](https://developers.google.com/search/docs/appearance/structured-data/faqpage), [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
