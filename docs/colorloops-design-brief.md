# Colorloops Design Brief

## Current Direction

Colorloops should follow the original enhanced visual direction: a cinematic AI product universe with cosmic black, chromatic loop identity, orbit particles, glass edges, and spectral light. Do not shift the site into a traditional enterprise tech, corporate navy, or SaaS dashboard style.

Figma archive:
https://www.figma.com/design/QGNlOw3TDtuU3ZApKT4Jzb

Current reference page:
`03 Interaction Storyboard - Confirmed`

Current preview image:
`/Users/dger/.codex/generated_images/019f2aeb-a6d7-7921-ad1d-dbc6c1609930/ig_07c035bf85629308016a4ce32623fc8191b61add102461a40d.png`

Confirmed latest version:

- Keep the previously approved homepage identity: large braided chromatic 3D loop, giant `Colorloops` title, cosmic light trails, luminous floor field, and premium dark stage.
- Do not replace the braided 3D loop with a simple circular ring or generic orbit graphic.
- Keep the Hero clean: no right-side product/status list cards.
- The latest interaction storyboard is the current implementation reference for motion behavior.

## Visual System

Use black as the immersive stage, not as a flat dead background. The page should feel dark, spatial, luminous, and premium.

Core colors:

```txt
Base Black:      #02030A / #050611
Soft Void:       #090A14
Glass Surface:   rgba(12, 16, 28, 0.58)

Core Coral:      #FF6B5B
Core Cyan:       #22DDF2
Core Violet:     #A78BFA
Signal Amber:    #FFB84D
Signal Teal:     #2DD4BF

Text Main:       #F7F8FF
Text Muted:      #A6AEC4
Line:            rgba(255,255,255,0.12)
```

Avoid:

- Corporate navy dashboard backgrounds.
- Opaque enterprise SaaS panels.
- Beige, brown, or warm neutral themes.
- Pure black empty areas with no light, particles, or depth.
- Hero UI that looks like a product monitoring dashboard.

## Page Structure

The homepage sequence is:

1. Hero
2. Manifest
3. Product Universe
4. Featured Product
5. Proof of Build
6. Builder behind Colorloops
7. Send a Signal

## Hero Requirements

The Hero is a brand launch moment. It should focus on:

- `Colorloops` wordmark.
- Large chromatic 3D loop.
- Orbit particles and luminous floor rings.
- A compact `Colorloops AI · Live Signal` capsule.
- Primary CTA: `Explore Products`.
- Secondary CTA: `Brand Manifest`.

Remove from Hero:

- The right-side vertical product/status card list.
- The stacked cards for Companion AI, Recommendation OS, Education Pathways, Content Lab, and Career Advisor.
- Dashboard-like product telemetry in the first viewport.

Use the right side of the Hero for:

- Elegant negative space.
- Faint orbital lines.
- Sparse particles.
- Tiny unlabeled signal dots.
- Depth lighting that supports the central loop.

Product details should begin in the Product Universe section, not in the Hero.

## Interaction Design

Use motion to make the page feel like a living AI system, but keep reading stable.

Primary interactions:

- Pointer parallax: the 3D loop, light trails, title, and subtle signal points move at different depths.
- Scroll Morph: the Hero loop visually transitions into the Product Universe orbit system as the user scrolls.
- Click Spark: clicks and taps emit brief spectral particles using coral, cyan, violet, amber, and teal.
- Section reveal: text and cards illuminate with scan beams or light sweeps as they enter the viewport.
- Product hover/tap: Product Universe nodes glow on hover, dim unrelated orbit lines, and reveal the selected product state.
- Featured Product scan: Memory, Emotion, Safety, and Daily Rhythm panels activate in sequence.
- Proof counters: metrics count once when the Proof section enters the viewport.
- Contact pulse: `Send a Signal` triggers a stronger ring pulse and spark burst.

Confirmed motion storyboard:

1. Hero default: preserve the large braided 3D loop behind `Colorloops`, with clean right-side negative space, sparse signal dots, and orbit trails.
2. Pointer Parallax: cursor movement creates subtle camera tilt; foreground particles move faster than background stars; the loop shifts lightly without disorienting the user.
3. Click Spark: use a React Bits-style micro-interaction, not a heavy firework. The click emits roughly 12-24 thin spark fragments with varied short lengths, fast fade, and coral/cyan/violet/amber accents. No smoke, no chunky blobs, no large circular blast.
4. Scroll Morph: the Hero loop compresses and descends into the Product Universe orbit system, becoming the center visual for product nodes.
5. Mobile Tap: mobile keeps the same small braided loop in the Hero; Product Universe uses tap-to-expand nodes below the fold.

Reduced motion:

- Disable high-frequency parallax and particle bursts.
- Keep static luminous states and readable content.
- Do not remove core content or navigation.

## Mobile Requirements

Mobile should keep the same identity but simplify the interaction model.

- The mobile Hero must not stack product cards under the title.
- Keep only logo/nav, live signal capsule, `Colorloops`, loop visual, and CTAs in the mobile Hero.
- Product information starts below the fold in Product Universe.
- Replace hover interactions with tap-to-expand product cards.
- Keep tap targets at least 44px high.
- Reduce particle count and hide nonessential telemetry under narrow widths.

## Implementation Notes

Figma is the visual archive and static interaction-state reference. The real 3D, scroll, and particle behavior should be implemented and judged in the browser.

Implementation should preserve existing stack choices:

- Next.js / React.
- Three.js with `@react-three/fiber` for the interactive Hero background.
- Framer Motion for scroll reveals, parallax, counters, and card motion.
- Canvas overlay for Click Spark.
- CSS variables or global tokens for the Colorloops palette.

Acceptance criteria:

- First viewport reads as a premium AI brand website, not a resume site or dashboard.
- Hero right-side product/status card list is gone.
- Product details are still available in Product Universe.
- The page remains dark and cinematic without feeling visually empty or oppressive.
- Desktop and mobile layouts avoid text overlap and preserve clear hierarchy.
