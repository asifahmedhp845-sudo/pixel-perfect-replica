# APEX MOTORS — Website Development Plan

## Goal
Create a premium automotive experience that lets visitors discover three vehicles, inspect their performance and photography, and submit a test-drive request. No website code, images, or connected services will be created until you approve this plan.

## Creative direction
- **Palette:** deep black foundations, charcoal surfaces, silver typography, and restrained metallic-red accents. Red is reserved for primary actions and small performance details—not decorative gradients.
- **Typography:** Rajdhani for expressive automotive headlines and model names; Manrope for navigation, body text, and forms. Large, carefully spaced headlines with readable supporting text.
- **Composition:** cinematic full-width photography, editorial layouts, fine divider lines, and generous negative space. Only repeated vehicle items and genuinely framed specifications use cards, with corners no larger than 8px.
- **Photography:** a cohesive set of sharp automotive images: hero, three collection images, editorial detail, performance image, and gallery views. Cars remain clearly visible rather than hidden in darkness. Generate original imagery for concept cars; use licensed or supplied photography for real models.
- **Motion:** subtle entrance transitions, restrained image zooms, and performance counters activated when visible. Honor reduced-motion preferences.
- **Hero:** preserve the exact headline **BEYOND THE LIMITS.** and subtitle **Engineering excellence. Pure performance.** Include a prominent APEX MOTORS wordmark, Explore Collection action, and Discover More scroll cue. Make the photograph immersive while leaving a glimpse of the collection visible below.

## Website architecture
The homepage presents all seven requested sections as one cinematic overview. Dedicated pages make the navigation and deeper exploration useful rather than sending every link to a scroll position.

| Page | Content and primary interaction |
|---|---|
| `/` | Hero → featured collection → brand story → performance → gallery preview → test-drive form → footer |
| `/collection` | All three vehicles with large photographs, price, headline specifications, and Explore Vehicle actions |
| `/collection/$slug` | Vehicle photography, description, price, horsepower, acceleration, top speed, and a test-drive action with that vehicle selected |
| `/about` | Editorial automotive photography and APEX MOTORS brand storytelling |
| `/performance` | Engineering presentation and comparable specifications for the three vehicles |
| `/gallery` | Responsive photographic grid and interactive full-image viewing |
| `/test-drive` | Dedicated booking-request form using the same form as the homepage |

**Shared navigation:** Collection, About, Performance, Gallery, and Test Drive. Desktop navigation remains elegant over the hero; mobile uses an accessible menu. The footer repeats key destinations and includes genuine contact and social links when supplied.

## Sections and reusable components
1. **Navigation and footer:** consistent branding, clear current-page state, mobile menu, and visible keyboard focus.
2. **Cinematic hero:** responsive image framing, contrasting text, primary action, and an in-page scroll cue.
3. **Vehicle presentation:** three large image-led items with model name, price, concise specifications, subtle interaction effects, and vehicle-detail links.
4. **Editorial story:** full-width imagery and a restrained narrative about engineering, craftsmanship, and driving experience. Avoid unsupported claims about real company history.
5. **Performance display:** animated horsepower, 0–100 km/h acceleration, and top-speed figures; show units consistently and use real values or explicitly labeled concept specifications.
6. **Gallery viewer:** keyboard-accessible dialog with previous/next controls, image captions, close action, and focus restored to the original image.
7. **Test-drive request:** labeled name, email, preferred vehicle, and date fields; inline errors, submitting state, failure/retry state, and clear success feedback.

## Test-drive behavior and delivery
- Treat submissions as **requests**, not guaranteed appointments: confirmation means the request was received, not that availability has been reserved.
- Validate required fields, email format, vehicle choice, and date on both the page and the server. Preserve entries if submission fails and prevent repeated clicks while submitting.
- After plan approval, enable **Lovable Cloud** to store requests securely; anonymous visitors cannot read other visitors' details. There is no account requirement for requesting a drive.
- Store requests in `test_drive_requests`, accessible to the owner through **More → Database → test_drive_requests**.
- Owner email notifications are not assumed. Check email readiness during implementation; sending requires a verified owned domain and the owner's destination address. Stored requests still work without email.
- Do not invent deposits, booking availability, cancellation policies, or response-time promises.

## Content choices
- Working assumption: three original APEX concept cars, with prices and specifications explicitly identified as illustrative. Your collection choice can replace this before vehicle imagery and content are created.
- If you choose production cars, obtain your exact models and sales prices; verify published manufacturer specifications rather than inventing them.
- Obtain real contact details and social profile URLs before adding those links. Do not publish invented addresses or dead social links.

## Development sequence
1. **Foundation:** implement the semantic design system, typography, reusable controls, shared navigation/footer, and page structure.
2. **Visual experience:** create and inspect the coordinated imagery; build the hero, collection, editorial storytelling, performance presentation, gallery, and vehicle detail pages.
3. **Booking requests:** connect Cloud, secure request storage, implement validation and submission states, and confirm the selected vehicle carries into the form.
4. **Quality checks:** verify desktop and mobile layouts, navigation, gallery keyboard behavior, form errors, successful submission, and stored request retrieval. Remove only the test submission after verification.
5. **Handover:** report where requests arrive, whether email is active, and any remaining content dependencies. Publishing remains a separate action.

## Technical details
- Retain the existing **React 19, TypeScript, TanStack Start, and Tailwind v4** foundation.
- Define colors, fonts, borders, and motion centrally in `src/styles.css` with semantic OKLCH tokens; use reusable design-system controls instead of ad hoc styling.
- Keep shared presentation components separate from vehicle data and booking validation. Use a single vehicle catalog so cards, detail pages, performance comparisons, and form options stay consistent.
- Use TanStack routes with a shared root shell and unique page titles, descriptions, and social metadata for every content page.
- Store generated or supplied media through the project asset flow. Reserve image dimensions, prioritize the hero, and lazy-load below-the-fold images.
- Handle booking persistence through a validated server function compatible with the hosted runtime. Keep privileged credentials server-side and private submissions inaccessible to public reads.
- Add focused tests for booking validation and vehicle selection; run relevant existing tests. Verify the actual booking flow through the browser and confirm the stored record rather than relying on a visual confirmation alone.

## Scope boundaries
No checkout, payments, customer accounts, live inventory management, owner dashboard, or automated SMS/WhatsApp messaging. No video background is required: the brief calls for a cinematic photograph, which is faster and more accessible.

## Approval
Approving this plan starts implementation. The collection choice and any supplied business details will guide the final vehicle content and contact information.