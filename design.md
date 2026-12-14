# Crafture public website — design and content reference

Updated December 11, 2026. Applies to the public Homepage, About, Career GPS, and Crafture Network pages. It does not replace the separate design system for the assessment app or extension.

**Source briefs:** `Crafture_Complete_Visual_Design_Brief_for_Developer.docx` governs design. `Crafture_Developer_Content_Additions_Final.docx` governs copy and placement. Retain working destinations and interactive demos. Replace or add content only where covered by the briefs or explicitly approved by Aditya. Treat the concept-board UI as direction, not product proof.

## Positioning and voice

- Crafture is a SaaS career platform for job seekers in the USA, not a staffing agency or founder-led consultancy.
- Philosophy: **Diagnosis Before Prescription.** Understand the situation, identify bottlenecks, prioritize what matters, then take action.
- Tagline: **Your Career. Your Direction. Your GPS.**
- Career GPS is the flagship: diagnose the job search and choose what to fix first. Crafture Network is the supporting product: organize hiring-manager and recruiter outreach and follow-ups. Do not imply a technical integration between the products.
- Use clear, professional English and “USA” in public site copy. No founder profiles/photos, placement stats, guaranteed outcomes, or unverified testimonials. Keep illustrative metrics visibly labeled. No promises about immigration or work authorization.

## Shared design system

| Role | Token |
| --- | --- |
| Headings, navigation and footer | Midnight Navy `#14243A` |
| Primary action surfaces and progress | Crafture Green `#28A879` |
| Readable green accent text | Deep Green `#136749` |
| Tinted sections and quiet highlights | Soft Mint `#E8F6EF` |
| Main canvas | Cloud White `#F8FAFC` |
| Supporting palette | Slate Grey `#64748B` |
| Cards, dividers and inputs | Border Grey `#E2E8F0` |

Use **Inter** consistently: upright bold headings, normal body text, comfortable line height, and small labels that remain legible. Use green as an accent rather than a full-page background. White cards, quiet borders and shadows, consistent outline icons, and primary buttons with approximately 8–10 px corners. Keep dark readable labels on green actions. Do not bring back the old indigo/violet/obsidian marketing theme or italic hero headings.

Shared navigation uses the Crafture logo, Products dropdown with real product marks, How It Works, and About: keyboard and mouse on desktop, tap on mobile. The homepage logo reloads the homepage. Keep a visible **Back to home** link on About and both product pages. Footer carries the tagline, Products, Company, and Support links. Show “Location: Houston, Texas” with a location pin and a clickable `hello@crafture.me` link with an envelope icon in the shared footer. Include official social and policy links only when destinations are verified; never add fake legal links, unverified networks, or login placeholders.

### Hero rules

- Use Inter across the public site. Hero headings share one responsive size scale, 800 weight, 1.07 line height, and −0.025em tracking. Section headings use −0.025em tracking and a more open line height. Keep the hierarchy visible without changing the type inside product demos.
- Green hero accents stay upright and slightly smaller: 0.90em on About and both product pages. Homepage is the intentional exception: “Your Career.” uses the base size, “Your Direction.” is 1.045em, and “Your GPS.” is 0.85em, with the green pin centered above its period.
- Career GPS and Crafture Network: use `padding-block-start: clamp(12px, 2.8vw, 40px)` below the Back to home row. Align copy and visual at the top of their desktop grid and preserve their bottom spacing, copy, CTAs, and demos. This top-spacing change does not affect Homepage or About.
- Keep one primary action per hero. Use an accessible, labeled sample or the actual product UI instead of generic stock images. Preserve useful existing motion; avoid visual noise and support reduced motion.
- Stack content at phone and narrow tablet widths; protect the gap between heading copy and the adjacent illustration. Keep headings and buttons comfortably inside the viewport. Use a two-column hero where there is room and collapse it naturally on tablets/phones.

### Card and walkthrough labels

Do not add generic Sample, Example, Illustrative example, Flagship product or Supporting product badges on marketing cards or demo chrome. Keep hierarchy through layout, order and copy. Preserve existing contextual copy and accessible names that explain a walkthrough. Do not replace removed badges with a new illustrative note. Keep functional status indicators, navigation, section labels and working demo controls.

## Page map and section requirements

### Homepage — `/`

1. **Hero:** use the approved tagline and new copy about finding what is actually holding the job search back. Primary CTA: **Start Your Career Assessment**. Use the interactive Career GPS report demo on the right, or below the copy on mobile, labeled illustrative. Do not place a duplicate title or label row above the report.
2. **Job Search Blockers:** keep the existing icon cards and working link cues. Different problems call for different solutions; the interview-prep card opens its corresponding FAQ answer.
3. **Diagnosis Before Prescription:** show the four-step route: understand, identify, prioritize, act. Horizontal on desktop and vertical on mobile.
4. **Who We Help:** show OPT/STEM OPT, H-1B, H-4 EAD, recent grads and early-career professionals, experienced IT professionals, career changers, and people returning to work. This is audience context, not immigration guidance.
5. **How It Works:** short steps paired with visuals and expandable examples. Retain the working walkthrough.
6. **Products:** show Career GPS first and visually larger. Keep Crafture Network in the smaller supporting slot. Both use their authentic logos and link to their own routes.
7. **Why Crafture:** “You Don’t Need Every Solution. You Need the Right One.” Explain diagnosis, priorities, and purposeful next steps. Do not re-add the removed homepage marketing stats or testimonials without verification and permission.
8. **FAQ / final CTA:** accessible accordions, including whether everyone needs to buy a service. End with one assessment CTA.

### About — `/about`

- The hero visual shows how Crafture makes a job hunt or switch easier to manage: use Career GPS to decide what to work on, then Crafture Network to organize outreach and follow-ups. Do not turn it into a comparison of candidate problems. No founder story or outcome claim. Keep the visual beside the text on wider screens and below it on narrow screens. The silent About hero Remotion story changes visible UI states via a scripted cursor: Career GPS priorities → Crafture Network Queue → plan the next move. Autoplay once when visible, without visible Pause or Resume controls, then hold the final state. Pause off-screen or in hidden tabs and keep a readable static fallback for reduced-motion users.
- Editorial story centered on the job seeker's problem. Explain why more tools and courses do not necessarily lead to better results.
- Dedicated philosophy and route. Explain differences in experience, goals, and constraints without attributing results to personal stories.
- Balanced Mission and Vision cards, no unsupported market leadership statements.
- Values: Personalization, Clarity, Transparency, Practicality, Technology.
- Ecosystem: Career GPS diagnoses and prioritizes; Crafture Network supports the outreach step. Use authentic marks and separate product links.

### Career GPS — `/product/career-gps`

- Headline: **Find where your job search gets stuck.** Keep the interactive sample report and accessible report tabs.
- Inputs: resume, LinkedIn profile, and recent job-search activity. Explain why this is more than a resume review; do not promise unverified metrics or duration.
- Inside the report: Assessment Overview, Resume Insights, LinkedIn Insights, Job-Search Analysis, Priority Areas, and Action Plan where available. Make examples visibly illustrative.
- Show the verified flow: request early access to the Career GPS assessment on WhatsApp → complete the assessment → free Crafture call → full report + tailored ATS-friendly resume → review what to do next. Marketing CTAs on the product page prefill a product-specific WhatsApp request; do not link directly to the assessment there. State the call condition where the free full report is mentioned.
- FAQs cover preparation, timing as shown in the flow, what comes after the call, and no guaranteed interviews or offers. Use a real Privacy Policy URL when supplied.

### Crafture Network — `/product/networker`

- Headline: **Your Outreach. Your Schedule. One Organized Workflow.** Use the existing labeled campaign demo and keep the WhatsApp request-access flow. Do not link directly to an install or send a message during QA.
- Workflow: import relevant LinkedIn profiles → create campaign → personalize LinkedIn/Gmail messages → choose schedule and limits → review Queue → follow up.
- Keep the settings demos and explain actual controls: working days, hours, time zone, daily limits, pause and queued actions. Distinguish LinkedIn and Gmail; do not imply a partnership.
- Explain browser storage by default and separate optional integrations. No absolute privacy, deletion or platform compliance claims. Keep FAQ coverage for access, import, pause, queue, channel choice and disconnecting integrations.
- Use real product screens or labeled examples; redact personal data.

## Page scrolling and reveals

- Ease desktop wheel and trackpad scroll on the four marketing pages. Keep touch, keyboard, and nested scrollers native; in-page links retain their smooth navigation.
- On the homepage, reveal section intros only: move at most 14 px on desktop or 6 px on mobile. Tie the brief reveal to scroll position so it reverses without moving the hero, cards, FAQ rows, or Remotion demos. Respect reduced motion for both scrolling and reveals.

## Verification and release

- Run a production build. Check all four routes on a small phone, a larger phone, tablet and desktop. Check focus, menu/dropdown, FAQ, Back to home, assessment link, demo tabs and WhatsApp link destination. Do not submit forms or send messages in QA.
- Verify live canonical routes on `www.crafture.me`; the bare domain/DNS is a separate hold. No production edits to DNS, mail or nameservers as part of website design.
- Confirm official Privacy Policy and Terms URLs before linking. Confirm any future feature, numeric claim, proof asset, timing, offer change, permission, data-retention statement or platform claim before publishing it.

## Implementation references

- [Shared visual rules](src/app/brand-brief.css) and [shared header/footer](src/components/brief/BrandBrief.jsx)
- [Homepage](src/app/homepage-preview/PunchHome.jsx) and [About](src/app/about/page.jsx)
- [Career GPS hero CSS](src/app/product/career-gps/career-gps.module.css) and [Network hero CSS](src/app/product/networker/network.module.css)
- Older design material under `docs/` is historical where it conflicts with this public-site reference.

### Desktop heading hierarchy

- Home, About, Career GPS, and Crafture Network share one desktop type scale. The H1 is the largest. Main section headings are the next tier; shared editorial subsections use the smaller tier. At 1440 px, these are approximately 73, 55, and 48 px respectively. Leave mobile and interactive demo typography on their own scales.

### Hero motion and editorial readability

- The compact Career GPS report on Home and the Career GPS page loops when visible: the funnel leads to the stalled stage and the first recommendation, then a visible cursor opens Resume Lab and LinkedIn Studio and returns to Overview. Hover, keyboard focus and manual tab selection suspend the tour; it resumes after interaction. The homepage GPS pin repeats a small bounce with rest between cycles. Use dark ink on light and green marketing CTA fills. The full interactive report remains available; reduced motion shows Overview immediately.
- Prefer readable Inter body copy with comfortable line height and a moderate measure; use clearer small labels and stronger supporting text contrast without changing the approved H1 sizes, GPS pin or scroll behavior.
