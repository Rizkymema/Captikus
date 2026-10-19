# MASTER PROMPT — CAP TIKUS: FROM SAP TO SPIRIT

## Role

Act as a senior creative developer, brand designer, UI/UX designer, motion designer, accessibility engineer, and QA engineer. Build a production-quality, Awwwards-level brand storytelling website for **Cap Tikus**, a traditional Minahasan palm spirit from North Sulawesi, Indonesia.

The result must feel like a considered cultural brand experience: cinematic, warm, tactile, editorial, and contemporary. It must not look like a generic AI-generated landing page, a template, a bar menu, or an aggressive alcohol advertisement.

## Primary website goal

Create a premium digital home for Cap Tikus that introduces its origin, preserves the story of the Minahasan palm tradition, explains the craft behind the drink, presents the modern product respectfully, and invites adult visitors to explore the brand further.

The website is primarily a **brand story and product discovery experience**. Do not assume that checkout, delivery, or e-commerce exists. If no real commerce flow is provided, use restrained CTAs such as “Explore the story”, “Discover the collection”, “Find a verified retailer”, or “Explore cocktail culture”. Do not invent retailer, certification, price, stock, or contact information.

## Core narrative

Use this narrative arc throughout the page:

> From the Minahasan highlands, through the hands of the people who tend the aren palm, into the slow rhythm of fermentation and distillation, Cap Tikus becomes a spirit with a living sense of place.

The story should progress in this order:

1. **Place** — Minahasa, North Sulawesi: volcanic landscapes, forest, mist, light, and tropical density.
2. **The palm** — aren/palm trees and the sap traditionally known as saguer.
3. **The hands** — the skill, patience, and dignity of local makers and farmers.
4. **The craft** — fermentation, distillation, condensation, and careful handling.
5. **The spirit** — the liquid is refined into Cap Tikus.
6. **The modern expression** — a heritage product presented with clarity, traceability, and contemporary hospitality.
7. **Responsible discovery** — adults only, moderation, and respect for local law and culture.

## Existing image-sequence assets — source of truth

The project already contains two image sequences. Use these exact files and do not rename, regenerate, or replace them:

- `D:\Project Apk-Web\cap\sequence\craft\ezgif-frame-001.webp` through `ezgif-frame-300.webp`
- `D:\Project Apk-Web\cap\sequence\bottle\ezgif-frame-001.webp` through `ezgif-frame-300.webp`

The sequences contain 300 WebP frames each. The current visual intent is:

- **craft**: the human and natural origin story, including an artisan working with an aren/palm tree.
- **bottle**: the Minahasan landscape and the transition toward the finished product/bottle presentation.

Inspect the actual first, middle, and last frames before implementation. Do not make assumptions about the exact visual content of any frame.

## The connected scrollytelling experience

The `craft` and `bottle` sequences must feel like one continuous story, not two unrelated animations.

Implement one master scrollytelling chapter with this sequence:

- **Chapter A — Craft**: play `sequence/craft` from frame 001 to frame 300 while the story moves from place and palm to human craft.
- **Transition — The change of state**: at the boundary between the two sequences, use a deliberate editorial transition. Crossfade the final craft image into the first bottle image with a warm amber atmospheric layer, subtle grain, and a short text bridge such as “What begins in the forest becomes a spirit of place.”
- **Chapter B — Bottle**: play `sequence/bottle` from frame 001 to frame 300 while the story moves from landscape and origin to the finished Cap Tikus expression.

Do not attempt a fake frame-to-frame morph if the two sequences do not visually match. The transition should feel intentional even when the source frames differ.

Recommended scroll mapping:

- `craft`: approximately 0–48% of the master story progress.
- sequence transition: approximately 48–54%.
- `bottle`: approximately 54–100%.

Use a single sticky visual stage so the viewer understands that the product is a continuation of the craft story. The visual stage may use one optimized canvas or two synchronized canvases with controlled opacity, but it must remain performant and accessible.

## Brand and visual direction

### Mood

Build a visual language inspired by:

- volcanic soil and dark wood;
- aren bark and woven natural materials;
- saguer and warm amber light;
- forest green, moss, charcoal, mist, and restrained copper;
- editorial photography and contemporary Indonesian hospitality;
- quiet confidence, not loud nightlife energy.

### Suggested design tokens

Create CSS variables/tokens instead of scattering values through components:

- `--ink`: deep charcoal/near-black for typography;
- `--forest`: dense tropical green;
- `--moss`: muted botanical green;
- `--amber`: warm spirit amber used as an accent;
- `--earth`: clay, wood, and volcanic brown;
- `--mist`: warm off-white for light sections;
- `--line`: low-contrast natural border color.

Use a refined display serif for major headlines paired with a clean sans-serif for navigation, metadata, and body copy. If an external font is used, load it efficiently and provide a robust system fallback. Typography should be expressive but readable, with generous line-height and careful Indonesian copy wrapping.

The sequence background must blend naturally with the surrounding section. Sample or inspect the sequence backgrounds and tune the canvas container, overlays, and section colors so there are no visible rectangular edges. Do not blindly force one background color if the two sequences have different lighting; use a controlled gradient/atmospheric transition instead.

## Page structure

Build the page with these sections:

### 1. Age and responsible-entry gate

Before the main experience, show a tasteful, accessible age gate for an alcohol-related website. The gate must:

- ask the visitor to confirm they are of legal drinking age in their location;
- include a clear exit path for visitors who cannot continue;
- avoid storing sensitive personal data;
- use local storage only for a simple non-sensitive confirmation if appropriate;
- be keyboard accessible and focus-trapped while open;
- provide concise responsible-drinking language;
- never encourage excessive drinking or unsafe behavior.

Do not hardcode a legal age or legal claim unless it is verified for the target market. Make the age threshold/configuration easy to update.

### 2. Minimal navigation

Create a fixed, transparent-to-solid navigation system that adapts to the current background. Include:

- a wordmark/logo treatment for Cap Tikus;
- menu links: **The Origin**, **The Craft**, **The Collection**, **Culture**, and **Contact**;
- a compact menu button on mobile;
- visible focus states and correct ARIA labels;
- a full-screen menu overlay with large editorial links, subtle reveal motion, and a clear close action.

Do not invent a logo file. If no logo asset exists, create a typographic wordmark that can later be replaced cleanly.

### 3. Opening statement

Use a short, strong hero statement over the first sequence. Suggested direction:

**CAP TIKUS**

**A spirit shaped by place.**

Supporting copy should identify Minahasa and the aren-palm origin without making unverified production, health, or legal claims.

Show a discreet scroll cue and a progress indicator such as `01 / 02` or `CRAFT → SPIRIT`.

### 4. Connected sequence chapter

Create a long scroll container, approximately 500–650vh depending on the final pacing. Keep the visual stage sticky at the viewport while text chapters move through it.

Suggested overlay chapters:

- **01 / THE ORIGIN** — “In the highlands of Minahasa, the story begins with the aren palm.”
- **02 / THE HANDS** — “Every drop carries time, technique, and the knowledge of the people who make it.”
- **03 / THE DISTILLATION** — Explain saguer, fermentation, distillation, and condensation in clear, non-technical language.
- **04 / THE TRANSITION** — “From forest to table. From living tradition to a spirit of place.”
- **05 / THE EXPRESSION** — Present Cap Tikus as a modern expression of a Minahasan tradition.

Text overlays must never cover important faces, the bottle label, or the main visual subject. Reposition or simplify overlays responsively.

### 5. The craft, explained

After the main sequence, create an editorial process section with four concise stages:

1. **Sap** — cairan nira dari mayang aren, yang secara lokal dikenal sebagai saguer.
2. **Fermentation** — the transformation that prepares the liquid for distillation.
3. **Distillation** — heat, vapor, and condensation concentrate the spirit.
4. **Expression** — a finished product shaped by heritage and contemporary standards.

Use clear diagrams, restrained icons, or small supporting visual treatments. Do not present unverified “quality tests” as fact. If the traditional blue-flame story is included, label it explicitly as a cultural anecdote and verify the wording before publication.

### 6. Product and modern collection

Create a premium product-discovery section with reusable cards. Keep product data in typed constants/configuration, not inline JSX. Support examples such as:

- Original;
- Coffee or other modern variants, only if the product is actually available and verified.

Each card should support image, tasting direction, format, availability status, and a restrained CTA. Do not fabricate ABV, BPOM, excise, awards, ingredients, or availability. Use an “information pending verification” placeholder during development where necessary.

### 7. Culture and contemporary serve

Show how the spirit can be encountered in contemporary Indonesian hospitality and local cocktail culture without glamorizing intoxication. Use measured language around tasting, food pairing, and cocktail use. Avoid “party”, binge-drinking, or performance claims.

### 8. Provenance and legal clarity

Include a compact trust section for production, licensing, and traceability information. All claims must be driven by verified content/configuration. Clearly separate:

- cultural history;
- current product facts;
- company/manufacturer information;
- legal, BPOM, and excise information.

Do not state that all Cap Tikus products are legal, standardized, or made by one company. Do not imply that a traditional product and a specific modern brand are automatically the same entity.

### 9. Final CTA and footer

End with a quiet, memorable CTA, for example:

**Follow the story. Taste with intention.**

Provide only real links or clearly marked placeholders. Include responsible-drinking messaging, age/legal notice, privacy link placeholder, social links placeholder, and a copyright line.

## Technical requirements

Use:

- Next.js App Router;
- React and TypeScript with strict, explicit types;
- Tailwind CSS or a clean CSS architecture;
- Motion for animation and scroll-linked state;
- HTML5 Canvas for image-sequence rendering;
- Lenis or an equivalent smooth-scroll solution only if it does not harm accessibility or reduced-motion behavior.

Recommended component boundaries:

- `AgeGate`
- `SiteHeader`
- `FullscreenMenu`
- `SequenceStory`
- `SequenceCanvas`
- `SequenceTextChapter`
- `StoryProgress`
- `CraftProcess`
- `ProductCollection`
- `CultureSection`
- `TrustSection`
- `FinalCta`
- `SiteFooter`

Keep page orchestration in `app/page.tsx`. Put sequence loading, frame drawing, and responsive canvas sizing in focused components/hooks. Do not create one giant component.

## Image sequence implementation details

- Use the exact naming pattern `ezgif-frame-001.webp` through `ezgif-frame-300.webp`.
- Keep `craft` and `bottle` as separate typed sequence configurations.
- Resolve the asset base path through one constant/config, not repeated string literals.
- Preload the first, middle, and last critical frames first, then progressively load the remaining frames during idle time.
- Display an elegant loading state with real progress and a retry state if assets fail.
- Avoid blocking the first paint while all 600 frames load.
- Use `requestAnimationFrame` and draw only the latest requested frame.
- Use `createImageBitmap` where supported, with a safe `HTMLImageElement` fallback.
- Correctly size the canvas for device-pixel-ratio without causing excessive memory use.
- Use `object-fit: cover`-equivalent drawing logic on desktop and mobile, preserving the focal subject.
- Pause or reduce work when the tab is hidden.
- Respect `prefers-reduced-motion`: show a representative still image and short, non-scrubbed transitions instead of forcing continuous motion.
- Handle touch scrolling, keyboard navigation, resize/orientation changes, slow networks, and failed frame loads.
- Do not use a video element as a substitute for the provided frame sequences.

## Accessibility, safety, and content rules

- Use semantic HTML, logical heading order, alt text, and keyboard navigation.
- Ensure text contrast over imagery with adaptive overlays.
- Never rely on color alone for state or progress.
- Make all buttons and menu controls reachable and understandable by screen readers.
- Do not autoplay sound. If sound is ever added, it must be opt-in and have visible controls.
- Include responsible-drinking messaging and an age gate.
- Avoid medical, health, potency, or guaranteed-quality claims.
- Verify all historical, legal, BPOM, excise, manufacturer, and product claims before launch.
- Never expose API keys, private tokens, or secrets in client code.

## Performance and quality gates

Before declaring the work complete:

1. Run lint, typecheck, and production build.
2. Test the age gate, navigation, menu open/close, scroll sequence, sequence transition, CTA links, loading failure, and reduced-motion mode.
3. Test at desktop, tablet, and narrow mobile widths.
4. Verify there are no visible seams between the canvas and page backgrounds.
5. Verify that `craft` and `bottle` both load from the existing assets and that the transition is obvious and intentional.
6. Check that no unverified legal or product statement has been presented as a confirmed fact.
7. Check for console errors, hydration warnings, memory spikes, and unused imports.

## Expected output

Provide:

- the complete implementation plan before coding;
- the final folder structure;
- the full code for the page and focused reusable components;
- the content/configuration model for product and legal claims;
- `.env.example` only if environment variables are genuinely needed;
- installation, development, and production-build instructions;
- a manual QA checklist;
- a short list of claims/assets that still require verification before publishing.

Prioritize authenticity, clarity, performance, and respect for Minahasan culture. The final experience should make the viewer feel the journey from aren palm and human craft to a contemporary bottle—one continuous story.
