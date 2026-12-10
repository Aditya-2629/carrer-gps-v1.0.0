# Crafture Design Skill

Use this self-contained reference for new Crafture product pages and redesigns. Example prompt: `Use DESIGN-SKILL.md to redesign the Career GPS product page. Keep approved assets, routes, and production unchanged unless scoped otherwise.`

## Crafture product pages

Make one product and one next step clear on the first screen. Preserve the approved logo, palette, assets, routes and destination ownership unless the task specifically changes them. A product page explains its own product; the parent homepage remains the directory at the brand level.

## Workflow

1. **Lock scope and evidence.** Identify the named product, route, primary audience, verified action and release state. Read runtime source and current page/link behavior before trusting a README, marketing screenshots, or a prototype. Treat verified brand claims and product outcomes separately. Mark example data and unfinished destinations internally; never turn them into user-facing promises.
2. **Plan the scroll.** Define one user question per section. Start with product identity, benefit, real CTA, and a concrete workspace example. Move methodology and exhaustive feature details down the page. Remove duplicate explanations; a visual should resolve a question, not repeat the paragraph next to it.
3. **Art direct one working surface.** Use approved Crafture visual tokens and real UI patterns. Art is supporting texture or illustration; meaningful words, evidence, labels and CTA stay live HTML. Construct product-native components rather than pasted competitor art or synthetic full-page screenshots.
4. **Choose motion by surface.** Hero default: lightweight React/CSS, filmed cursor on a focal target, no embedded video or visible timeline/player chrome. Keep a meaningful static SSR equivalent; provide accessible pause/resume if sustained automatic movement would otherwise be unavoidable. Reserve optional Remotion rendering in the browser for below-fold choreography that needs deterministic timing.
5. **Review and release only within scope.** Check small screens and actual destinations, pause/fallback, factual claims and keyboard paths, then build/test. Do not change production, indexing, routes, analytics, or approved assets by implication.

Read [visual system](#visual-system) for hierarchy, assets and prompts; [motion recipes](#motion-recipes) for shot timing and implementation; [offers and release QA](#product-offers-and-release-qa) for product evidence, CTA routing, and checks. Paths are from the Crafture website checkout, not this skill folder.


---

<a id="visual-system"></a>

## Visual system and art brief

### Carry over, not clone

Reference the active hierarchy in `src/app/homepage-preview/PunchHome.jsx`, tokens in `punch.module.css`, framing in `CraftureStory.jsx` and `crafture-story.module.css`. Use source values as a proven starting point, not a mandate to duplicate homepage sections.

| Role | Proven example |
| --- | --- |
| Canvas | Paper `#fbfaf4`; ink `#14251d`; muted copy `#48584e`; rule `#d8dfd0` |
| Action | Leaf `#17633a` for emphasis/focus; lime `#c4fa66` for prominent CTA; dark `#13231e` for an occasional depth section; signal `#a83227` only for a meaningful blocker |
| Type | Plus Jakarta Sans → Inter → system. On large pages, bold tight display headline (.98 line-height) with optional Georgia italic, used once for contrast; copy 1–1.18rem at ~1.5–1.62 line-height. Eyebrow .73rem uppercase with letter spacing reserved for short orientation labels. Use true available fonts, never fake a loaded family. |
| Scale | Container up to 1240px; reference gutters 42px desktop, 26px mid-width, 16px mobile. Hero can be ~46/54 copy/visual on roomy desktops; collapse at 720px or earlier when needed for content. Use minmax(0,1fr), width reservations and bounded text. |
| Texture | Soft paper/fern tints, one line/contour texture behind the work surface, and purposeful depth. Do not put dot patterns across all cards or use gradients, glass effects or floating tiles as a substitute for content. |

Keep original Crafture logo in compact navbar and footer: `/assets/images/crafture-logo.png` (1600×533 source; render small and responsive). Intro wordmark `crafture-text-logo.png` (1139×292) is distinct. Original product icons: `crafture-gps-logo.jpg` and `crafture-network-logo.jpg`, normally 39–48px display with proper aspect/crop and empty alt beside adjacent product name. Keep mascot to the approved intro, not duplicated in workspace art; intro must not block new product-page navigation.

**Page order:** compact parent-linked nav → one product outcome and CTA → product-native example → three steps or proof of usefulness (not both if they repeat) → qualified evidence / source-linked reviews where available → short product FAQ → final same-action CTA → compact footer. For e.g. screenshot proof, show the before and after under one question and the explanation only if necessary. Product nav can route to Overview, How it works, and FAQ sections if they exist. Skip empty buckets. Keep mobile DOM reading order benefit → action → example. Pricing only where the actual product has established offers; “Book a Free Call” does not make an unknown price a plan.

**Footer and trust:** study `PunchReviewCarousel.jsx`, `review-loop.module.css`, `PunchSocials.jsx` and `social-footer.module.css` for layout/interaction, not truth or destinations. The preview social buttons are refresh placeholders; never ship that behavior as a claimed social link. Reuse only approved URLs; hide missing links instead of inventing them. Keep reviews verbatim, scoped to what the review actually covers, with real source link if available; initials are fine, fictional or generated images are never allowed for testimonials. Default to static or user-controlled reviews; if an authorized carousel runs, pause on hover/focus/interaction, hide cloned cards from assistive tech, stop offscreen/hidden and honor reduced motion.

### Visual asset brief

- Existing `/assets/images/crafture-hero-illustrations.webp` is 960×320, 30 KB: three 320-square cells for roles / résumé / outreach at positions 0%, 50%, 100% using `background-size:300% 100%`. `crafture-story-portraits.webp` is 320×320, 13 KB: four portraits in 2×2 cells, `background-size:200% 200%`. Don't generate replacements to solve a sizing/cropping issue. Position a subject inside the central safe area of a cell; prevent cell bleed and cropping at 360px.
- Reuse an asset if the same visual serves the same meaning. Otherwise draft the asset as world-building only, with an image family rather than unrelated illustrations. For a small decorative panel aim roughly 20–45 KB WebP and 1:1, or a single illustration around 60–100 KB at 3:2 if the larger role justifies it. Budget by measured rendering, not rigid limits. Declare aspect and dimensions. Inline SVG, CSS or native UI is better for icons, cards, directional arrows, type and charts.
- **Career GPS illustration starter:** “Editorial graphic for a product demo side panel. Three small paper role-tabs narrow into one outlined leaf-green résumé sheet, one highlighted evidence line, spare off-white field, soft tactile shadows, etched fern detail, screenprint-like clean contours, a centered motif and generous clear margins. Square crop, no text, logos, gauges, generic robot, or human.” Build evidence labels and selectable UI in HTML.
- **Crafture Network illustration starter:** “Three original contact tokens flow into a single neatly stacked draft envelope, restrained warm white and fern-green palette, two simple geometric connecting lines, centered within square safe crop, vector-like shapes with subtle paper depth, no words, platform logos, bulk-send symbols, or guarantees.” If identity clarifies a contact example, use synthetic fictional names and a small varied headshot/illustrated avatar; identify it as an example, never borrowed public profile photos or actual candidate data.


---

<a id="motion-recipes"></a>

## Product motion playbook

Motion is a product demonstration, not an ambient screensaver. No embedded video or visible hero timeline/control strip by default; illustrative pointers never act as application controls. Start with a static composition, then add moves. Pick one useful event per shot, following `context → target → result → hold`, not three simultaneous zooms.

### Worked direction and shot templates

The [Jobright homepage](https://jobright.ai/) 33.589s hero inspired the mechanism, not the assets. Public playback samples are approximate, not a full frame decode: around 6.9–8.3s several cards separate from a dimmed tile wall then expand; ~8.6–12.1s the recognizable titles settle into the results list; ~13.1s a drawn cursor targets a button and ~14.1–16s the result appears and holds beside it. At ~19.9–21.1s it crops to connection cards; ~25–30s an action transitions into the résumé and selected lines highlight; ~31s an end card appears. Reuse the attention grammar, not their logos, headshots, art, titles or score claims.

| Product surface | Starting pose | Target and camera | Result and hold |
| --- | --- | --- | --- |
| Career GPS hero | One example funnel and a readable named target role | Cursor settles near the bottleneck, push 1.06–1.105× toward it | Show one practice task beside the stage; hold ≥1.2s; assessment CTA remains outside the example |
| Career GPS Resume Lab | One anonymous résumé line and one relevant skill | Target “Compare evidence”; lift or swap only the affected line | Show evidence-backed STAR rewrite and the exact changed phrase; never depict invented metrics |
| Crafture Network hero | A sample audience and 2–3 fictional contacts max | Target “Draft a message”; zoom toward the contact label or draft action, not a platform logo | Reveal a short tailored draft next to the recipient; end at draft/review, not sent or guaranteed reply |
| Static before/after | Readable paired states under one question | Optional highlight travels from before to after; no cursor if transition is explanatory | Leave both results visible or provide explicit manual toggle on narrow screens |

Reference timing for a 4–6s opener at 30fps: frames 0–10 reveal stable context; 10–20 begin pointer travel (60–80px max on desktop, shorter mobile); 20–24 show click pulse; 24–38 damped zoom/reveal; 38–96 hold; then settle/cut into the next beat or keep the final frame. Tune to reading time. Use cubic ease-out for approach/reveal, soft ease-in/out for return; avoid overshoot for UI text. Keep target and pulse positioned relative to the set, not viewport. Hide the pointer before the long hold. Reframe the whole composition rather than enlarging a tiny target on mobile.

### React/CSS hero

`src/app/homepage-preview/CraftureStory.jsx` + `crafture-story.module.css` show the active hero pattern: chapters at 0 / 3600 / 7600 / 11600 / 14800 ms, total 18200 ms; click after ~980 ms on actionable beats, final product-pair beat holds. These are homepage examples, not product page requirements. Prefer fewer product-specific beats and one pass; if auto-repeating or still moving after five seconds, make pause/restart discoverable and keyboard-accessible via a small control rather than visible player chrome. Do not make any page nav, form, or CTA wait for animation.

- Put the meaningful still or ordered text in SSR markup. Animated duplicate is `aria-hidden`; disabled animation must not remove any content needed to understand what the product does.
- Use semantic React state for beat/click boundaries; CSS custom properties/data attributes drive transform, opacity and scale. `requestAnimationFrame` only where needed: accumulate elapsed monotonic time, cap long deltas, update component state only on a changed beat. Hold offscreen or when document is hidden, cancel on teardown, keep media-query listeners clean. If observer/media detection is unavailable, fall back to still. Respect reduced motion at initial render and while open; avoid fetching optional art/player chunks for users who opt out when practical.
- Existing detail direction: `DemoDirection.jsx` measures `[data-motion-cue]` targets with `ResizeObserver` and computes a percent anchor. Its Remotion `CLICK` is frame 16; zoom grows by 10.5%, with 8-frame entry, 13-frame decaying pulse and exit by click+19. Measure untransformed boxes or use local anchors so later zoom measurements don't drift. Verify arrow tip lands on the rendered control at 320/390/1440. On mobile avoid cropping meaningful text during the push. Decorative arcs, patterns and pulse ring get pointer-events:none.
- Hero image/chrome heights are reserved. Do not set fixed visual dimensions that clip a narrower title, and do not rely on hover; static image and live CTA should work on touch with motion stopped.

### Optional Remotion timeline, below fold

See `PunchMotion.jsx` → `PunchPlayer.jsx` → `DemoDirection.jsx`; this is a dynamically mounted Remotion Player rendering components, not an embedded video. Prefer DOM/CSS for simple states. Use Remotion when three or more timed actions need deterministic coordination. Specify composition width/height for each surface: existing stage examples 570×330 desktop and 380×305 mobile; comparison desktop 1040×250 and mobile 380×378; journey 570×390 / 380×350. Frame-based examples use 30fps. No need to match the homepage playback rate or loop length.

Use `const local = frame - starts[i]`; clamp normalized progress between exact frame endpoints and steady final frame. Drive a real UI-shaped component via props: `CompareAtAGlance.jsx` lights the destination strip, `PunchJourney.jsx` connects before → evidence row with scaleX, and `GpsReportScene.jsx` renders three distinct report tabs. Keep static props portraying a whole understandable state. Lazy mount when in view; stop on hide/reduced motion and avoid starting under the intro. If looping an approved decorative panel, reset at a deliberate frame or match-cut rather than rewinding the narrative onscreen; background, never if text must be read. Below fold, all scenes should still work as static HTML.


---

<a id="product-offers-and-release-qa"></a>

## Product adaptation and release checks

### Career GPS — `/product/career-gps`

Current website entry `src/app/product/career-gps/page.jsx`, sibling `ResumeComparison`, shared `src/components/CraftureProductPreview`; the analysis supports Overview/Action Plan, Resume Lab, and LinkedIn guidance. Show a real product result in the first visual and detailed report tabs farther down: (1) 90-day funnel → bottleneck → immediate task / roadmap, (2) skill listed vs evidence shown → original STAR rewrite, (3) headline/About alternatives grounded in the candidate's work. The sample report in `src/app/homepage-preview/GpsReportScene.jsx` is a component example; use explicitly fictional/sanitized inputs. Don’t present sample assessment numbers as company-wide results or fixed output, confuse 90-day activity with a 90-day promise, or imply LinkedIn is a separate product. Keep verified claims as previously approved and clearly attribute them; no guarantee of applicant screening, interviews, hiring, or score gains.

**Action:** Link only to a verified assessment/preview path, using the agreed label (e.g. “Start Assessment” only if the button starts it). Booking belongs at the appropriate product step. Current copy says preview first, then full free report and tailored ATS-friendly résumé emailed after speaking with Crafture; never imply a booking click automatically unlocks the full product. Keep internal implementation and administration out of marketing copy. Don’t claim the exact same file delivery for all cases unless checked.

### Crafture Network — `/product/networker`

Current website entry `src/app/product/networker/page.jsx` still uses ‘Networker’ copy, while current homepage uses ‘Crafture Network’; preserve approved naming in the active request and do not rename route or product independently. Retain this as an outreach product page: audience → relevant contact → example personalized draft → review. Treat public campaign, sent, email support, extension store, device support and data/security claims as separate checks; UI in the homepage is illustrative, not runtime proof. Use the verified supported channels; avoid broad auto-send claims, “no ban risk”, platform endorsement or fabricated contact/reply numbers. Keep a long product tour below the fold only if authorized; demo scene itself stays DOM/CSS or optional below-fold Remotion.

**Action:** If public supported browser installation is verified, use “Install Crafture Network” as desktop primary with product-demo secondary; if not, use “See example workflow” to the working in-page example instead of promising install. For mobile where extension install is unavailable, keep demo primary and only add a real accessible Desktop link/copy option if verified. As seen in current preview source, actual install URL has not been supplied there; no guessed Chrome Web Store ID or route. Homepage/navbar/footer keep linking to the product overview, not directly to install or assessment. Future/unreleased offerings should remain out of live navigation until explicitly ready.

### Before release

- **Scope:** Verify repo/branch, active route and entry component, protected production and known preview domains. Preserve approved asset path, external/social URLs, FAQ contacts, and policies. Missing policy links remain missing until real. Don't alter preview `noindex`, canonical rules or live routes unless authorized for release. Do not publish by default.
- **First screen:** test 320, 360, 390, tablet, and 1440px. Read headline, CTA, and example without a full scroll; no horizontal overflow, cut text or focus clipping. Tap target size around 44px; contrast-test ink/leaf/lime/status pairings. Make any duplicated logo/carousel frames decorative; known review quote remains real and original source is linked when available.
- **Motion:** Record before click, click/pulse, first resulting frame, final hold, restart/pause, 390 and desktop crops. Set reduced motion at first load and toggle preference live. Test hidden tab, out of viewport, image/player failure, slow connection/no dependency chunk, and direct route without intro. The static frame must still answer the section’s question. Cursor must never hide focal copy or sit over real navigation.
- **Links and SEO:** Call through sticky/mobile nav, CTA, back to Crafture, assessment/demo/install as appropriate, and footer externally. No 404s, refresh placeholders, dummy or mislabelled actions. Provide unique product title, one H1, short description, accessible media context; metadata accurately follows preview or release stage.
- **Build:** Run actual repo’s lint/build/tests; serve preview from latest build; verify browser on final preview commit with motion and reduced-motion paths. Check existing routes unchanged when out of scope. Report what was tested, any unrun checks, and no unsupported conversion inference.
