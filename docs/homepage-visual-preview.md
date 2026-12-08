# Visual-first Crafture homepage preview

## What the comparison found

Compared the public Crafture and Careerflow homepages at 390px and 1440px. On Crafture, the workspace demo was already visible on the first phone screen. The slowdown was the stretch immediately after it: audience cards and supporting paragraphs, role-selection explanation and a second application story all preceded the product cards. The same warehouse scenario appeared in several consecutive sections. Careerflow alternated concise labels with a different visual form (faces, proof strip, comparison cards, then product visuals), so the visitor had less prose to process at once. Its logos, customer claims and brand style are not portable to Crafture.

## Design decisions

| Decision | Implementation |
| --- | --- |
| Bring the payoff closer to the hero | The first section after the workspace is a compact Before / After, followed by both product cards. Navigation order matches the reading and keyboard order. |
| Make the example understandable without reading paragraphs | Before and With Crafture remain visible together. The three-step Remotion example changes what is being compared and highlights the relevant line; its initial still starts with the résumé example. Stage buttons work without autoplay and extra context is expandable. |
| Use an image for a specific purpose | The original Crafture stationery illustration reinforces the difference between generic and relevant evidence. It contains no words or claims; the meaningful example stays in text. The WebP is optimized, not a hero-sized video payload. |
| Vary the visual rhythm without adding filler | Three audience cards pair the existing green heading style with bespoke project, first-role, or evidence illustrations. Audience guidance stays visible. The longer role and application tips remain available below the examples. |
| Preserve existing product and brand behavior | Keep the approved intro, workspace, product previews and links, community carousel, free offer, and FAQ. No new testimonials, outcomes, pricing, logo endorsements, or sending behavior. |

The design preview is not the user's pending full copy rewrite and does not change the live release. Focusable controls, semantic headings, visible fallback text and reduced-motion paths should survive any later copy pass.
