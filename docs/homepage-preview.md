# Crafture homepage draft

Run `npm ci`, then `npm run dev`; open `/homepage-preview`. The existing `/` route stays unchanged. The preview links to review versions of `/product/career-gps` and `/product/networker`; neither connects to installation, booking, or intake. Draft pages are marked noindex.

## What to review

- U.S. job-seeker headline, compact product navigation, and product-first copy.
- Desktop side-by-side comparison vs a tap-based before/after switch on small screens.
- Original walking mascot in a brief, non-blocking intro with a skip control; with an animated report example in hero and animated samples in the product cards, all with readable static end states. Reduced-motion and data-saving preferences suppress the video.
- One labeled résumé finding and next action in the sample report; no simulated scores or hiring results.

## Before launch

- Verify Google review permalinks, employer logo usage and the associated claim, and approved service and policy destinations before adding them. The first draft displays the original moving company logo artwork neutrally, without implying endorsement, partnership or verified hiring outcomes. Confirm usage and attribution before launch.
- Confirm official product slugs and public install/demo links; keep new pricing pending until the offers are approved.
- Motion pass: replace or complement the CSS sample with an approved Remotion render when available; test a replayable, roughly four-second sample on desktop (funnel highlight, real-work evidence gap, next action) with a static equivalent. On mobile, retain the focused motion on a single readable finding or draft. Avoid dashboard clutter. The full report walkthrough belongs on the Career GPS detail page.

## Second-pass visual direction

The product report is the main visual rather than an ornament. The desktop hero carries one large, animated three-step walkthrough with a pause control and direct stage selection; mobile stacks the same controls and keeps the text readable. The original animated mascot and wordmark only appear during the short, non-blocking opening inside that visual. Navigation stays usable from the start.

Design checks consulted: [Unslop](https://github.com/heydamir/unslop) for a product-specific focal point and restrained UI chrome; [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) for spacing, tap targets, focus and responsive verification; [Impeccable](https://github.com/pbakaus/impeccable) for state-based motion and static alternatives.

### Remotion hero revision
The homepage now plays the rendered `CraftureHero` composition in `motion/`; the separate Career GPS page keeps its own interactive sample. The clip is decorative with a visible text summary and a pause control. Reduced-motion and data-saver visitors get the poster. The Instrument Serif Italic font is bundled with its license. Re-render with matching Remotion and CLI packages (tested with 4.0.549) using `remotion render motion/index.jsx CraftureHero public/assets/crafture-hero-motion.mp4`.
