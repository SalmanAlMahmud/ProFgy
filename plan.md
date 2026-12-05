# ProfGy — Part 01: Project Setup & Architecture

## Context

- Working directory: `D:\ProfGy\ProFgy`
- Current state: completely empty; no existing project, config, or Git repository.
- Node: `v24.21.0`
- Package manager: `npm` via `npm.cmd`
- PowerShell blocks `npm.ps1` and `npx.ps1`; always use `.cmd` wrappers.
- Latest stable versions verified: Next.js `16.4.6`, React `19.3.1`,
  Tailwind CSS `4.3.5`, Framer Motion `14.14.0`, Lucide React `1.86.0`.

## Scope

Build only the project foundation. Do not build the final homepage, navbar, hero,
pricing, footer, or future page sections.

## Implementation Tasks

### 1. Scaffold Next.js

- Generate the official `create-next-app@16.4.6` scaffold in a temporary lowercase
  `profgy` directory because `ProFgy` is invalid as an npm package name.
- Options:
  - Next.js App Router
  - TypeScript
  - Tailwind CSS 4
  - ESLint
  - `src/` directory
  - Import alias: `@/*`
  - npm package manager
- Disable React Compiler, Cache Components, AGENTS.md, agent feedback, and Git init.
- Copy all scaffold files, including hidden files, into `D:\ProfGy\ProFgy`.
- Remove the temporary scaffold.
- Run `npm.cmd install`.

### 2. Dependencies

- Retain scaffold dependencies.
- Add:
  - `lucide-react`
  - `framer-motion`
- Do not add unused dependencies.
- Generate `package-lock.json`.

### 3. Folder Architecture

Create `.gitkeep` files in empty directories:

```text
public/images
public/icons
public/fonts

src/components/layout
src/components/sections
src/components/ui
src/components/shared
src/lib
src/hooks
src/types
```

Do not create placeholder components or section files.

### 4. Site Configuration

Create `src/config/site.ts` with typed `as const` configuration containing:

- Name: `ProfGy`
- Title: `ProfGy — Personal Branding Agency`
- Industry: `Personal Branding Agency`
- Tagline: `Build your brand. Own your voice. Create your influence.`
- Message: `Turn your expertise into influence.`
- Audience: professionals, founders/entrepreneurs, content creators, influencers
- Markets: Bangladesh, international clients

Import this configuration in the root layout and temporary homepage.

### 5. Global Styling

Update `src/app/globals.css`:

- Import Tailwind CSS 4 using `@import "tailwindcss";`
- Define CSS variables:
  - Deep Amethyst: `#24103D`
  - Royal Purple: `#4B1E7A`
  - Amethyst: `#7038A5`
  - Bright Purple: `#A56DE2`
  - Soft Lavender: `#D6B6F5`
  - Pale Lavender: `#F3E8FF`
- Define semantic background and foreground variables.
- Map colors and font variables into the Tailwind theme.
- Add box sizing, body reset, smooth scrolling, font smoothing, and text rendering.
- Default background: Pale Lavender.
- Default text: Deep Amethyst.
- No dark mode or complete design system yet.

### 6. Root Layout

Update `src/app/layout.tsx`:

- Set `lang="en"`.
- Import global CSS.
- Load Space Grotesk and Inter using `next/font/google`.
- Assign `--font-space-grotesk` and `--font-inter`.
- Set metadata from `siteConfig`:
  - Title: `ProfGy — Personal Branding Agency`
  - Description: `Build your brand. Own your voice. Create your influence.`
- Keep the layout minimal.

### 7. Temporary Homepage

Replace `src/app/page.tsx` with a minimal server component displaying only:

- `ProfGy`
- `Build your brand. Own your voice. Create your influence.`
- `Website foundation ready`

Use the heading font for the brand name and brand colors from the CSS variables.
No navbar or other sections.

### 8. Cleanup

- Remove unused create-next-app boilerplate assets and default homepage content.
- Preserve generated configuration and `src/app/favicon.ico`.
- Leave the project ready for Part 02.

## Validation

Run and report actual output for:

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run dev
```

For the development server:

- Start it.
- Confirm `http://localhost:3000` responds.
- Stop the server afterward.

Fix errors introduced by this work. Do not claim a check passed without running it.

## Final Report

Report:

- Discovered project state
- Files created/modified
- Dependencies added/retained
- Local run commands
- Lint, build, and dev-server results
- Any remaining issues

## Definition of Done

- Empty directory is now a working Next.js App Router project.
- TypeScript, Tailwind CSS 4, ESLint, Lucide React, and Framer Motion are installed.
- Brand configuration and colors are centralized.
- Fonts and metadata are configured.
- Temporary verification homepage renders.
- Lint and production build pass.
- Development server starts successfully.

---

# ProfGy — Part 02: Global Design System & Amethyst Theme

## Context

- Part 01 foundation is intact.
- Both `package-lock.json` and `pnpm-lock.yaml` exist; `node_modules` is pnpm-managed.
- Part 02 uses pnpm for validation and adds no dependencies.
- Chrome and Edge are available for headless screenshot checks.

## Scope

Build the global design system and reusable UI foundations only. Do not add the
navbar, hero, homepage sections, pricing page, or footer.

## Implementation Tasks

### 1. Design Tokens

Extend `src/app/globals.css` with:

- Brand colors, preserved from Part 01.
- Semantic colors for backgrounds, foregrounds, cards, borders, muted text,
  primary/secondary actions, focus, success, warning, and error.
- Responsive typography tokens using `clamp()` for display, h1–h4, body large,
  body, body small, labels, and buttons.
- Layout tokens for content widths, page padding, section spacing, card padding,
  grid gaps, and element spacing.
- Radius tokens: small, medium, large, extra large, pill.
- Shadow tokens: subtle, elevated, accent, and purple glow.
- Gradient, transition, easing, and focus-ring tokens.
- Reduced-motion overrides and a visible global focus state.

Map tokens into Tailwind through `@theme inline` and/or minimal custom utilities.

### 2. UI Components

Create:

- `src/lib/cn.ts`
- `src/components/ui/button.tsx`
  - Variants: primary, secondary, outline, ghost
  - Sizes: sm, md, lg
  - Optional icons, disabled state, focus-visible state
- `src/components/ui/container.tsx`
  - Narrow, default, wide, and full widths
- `src/components/ui/section.tsx`
  - Spacing and background variants
- `src/components/ui/badge.tsx`
  - Neutral, primary, outline, success, warning, error variants
- `src/components/ui/section-heading.tsx`
  - Eyebrow, heading, description, alignment, tone, heading level
- `src/components/ui/card.tsx`
  - Default, elevated, outline, dark, and interactive variants

Keep components server-compatible and avoid unnecessary client components.

### 3. Preview Route

Create `src/app/design-system/page.tsx`:

- Development-only via `notFound()` in production.
- Noindex metadata.
- Demonstrate brand colors, semantic colors, typography, buttons, badges,
  container/section spacing, cards, gradients, shadows, and focus states.
- Do not link it from navigation or modify the temporary homepage into the final site.

## Validation

Run:

```powershell
pnpm.cmd run lint
pnpm.cmd run build
```

Then start the development server and:

- Confirm `/` and `/design-system` respond.
- Capture and inspect desktop and mobile screenshots with headless Chrome.
- Check for horizontal overflow.

Verify the preview route is unavailable in production. Stop all test servers afterward.

## Definition of Done

- Design tokens and semantic colors are centralized.
- Typography, spacing, radius, shadow, and effect systems are reusable.
- Foundational UI components are implemented.
- Development-only preview route demonstrates the system.
- Lint and production build pass.
- Part 01 functionality remains intact.
- No navbar, hero, homepage sections, pricing, or footer are added.

---

# ProfGy — Part 03: Navbar & Responsive Navigation

## Context

- Parts 01 and 02 are complete.
- The design system, reusable UI primitives, and the isolated `/design-system` preview exist.
- The homepage remains the temporary Part 01 placeholder.
- Use a `(site)` route group so the navbar renders on site pages but not on `/design-system`.

## Scope

Build only the website navbar and responsive mobile navigation. Do not build the
homepage hero, other homepage sections, pricing, or footer.

## Implementation Tasks

### 1. Navigation Data

- Create `src/config/navigation.ts` with typed navigation links and CTA data:
  - Home `/`, Services `/services`, Our Process `/process`, Our Work `/work`,
    About `/about`, Pricing `/pricing`, Get a Quote `/contact`.

### 2. Route Structure

- Keep `src/app/layout.tsx` as the root document shell.
- Move `src/app/page.tsx` to `src/app/(site)/page.tsx` without changing its contents.
- Create `src/app/(site)/layout.tsx` to render the navbar above site content.
- Keep `src/app/design-system/page.tsx` outside the `(site)` group.

### 3. Button Reuse

- Refactor `src/components/ui/button.tsx` minimally to export a reusable
  `buttonVariants` helper while preserving the existing `Button` API and styles.
- Use `buttonVariants` with Next.js `Link` for the CTA; avoid duplicate classes
  and avoid nesting a button inside a link.

### 4. Layout Components

- Create `src/components/layout/navbar.tsx` as a server-compatible component:
  - Sticky white header, subtle bottom border, consistent `80px` height.
  - Desktop layout: ProfGy wordmark left, centered navigation, Get a Quote CTA right.
  - Uses existing `Container` and design tokens.
- Create `src/components/layout/nav-links.tsx` as a client component:
  - Next.js `Link` items from navigation config.
  - Active route state via `usePathname()` with `aria-current="page"`.
  - Hover, active, and visible focus states.
- Create `src/components/layout/mobile-nav.tsx` as a client component:
  - Lucide `Menu`/`X` toggle button with `aria-label`, `aria-expanded`, `aria-controls`.
  - Clean mobile panel below the header with vertical links and full-width CTA.
  - Close on link click, Escape, route change, and desktop resize.
  - Prevent background scrolling while open; restore on close/unmount.
  - Move focus into the panel on open, return focus to the toggle on close.
  - Implement lightweight focus trapping and no unnecessary direct DOM manipulation.

### 5. Visual Direction

- Premium, editorial, restrained.
- Space Grotesk wordmark, Deep Amethyst primary text, Amethyst/Bright Purple accents.
- Generous spacing, subtle border, rounded CTA, no glassmorphism or excessive animation.
- Desktop navigation at `lg+`; mobile navigation below `1024px`.

### 6. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Verify `/` and `/design-system` behavior in development.
- Verify production keeps `/design-system` unavailable.
- Test widths `1440`, `1024`, `768`, `390`, and `375`.
- Capture desktop and mobile screenshots, including open mobile menu.
- Check sticky behavior, overflow, alignment, z-index, scroll lock, keyboard, and Escape behavior.

## Definition of Done

- Navbar appears on site pages and not on the isolated design-system preview.
- Desktop and mobile navigation are accessible and responsive.
- Existing Part 01 and Part 02 functionality remains intact.
- Lint and production build pass.
- No hero, homepage sections, pricing, or footer are added.

---

# ProfGy — Part 04: Homepage Hero Section

## Context

- Parts 01–03 are complete.
- The homepage route is `src/app/(site)/page.tsx`.
- The site layout renders the navbar above page content.
- The design system, isolated preview route, and components must remain intact.
- Framer Motion, Lucide React, Space Grotesk, and Inter are already installed.

## Scope

Build only the homepage hero section. Do not add trust, services, audience,
process, portfolio, pricing, testimonials, FAQ, footer, or backend functionality.

## Implementation Tasks

### 1. Chosen Visual Direction

- Deep Amethyst editorial hero using the existing `bg-brand-gradient`.
- White navbar above, creating premium contrast.
- Pale Lavender layered panels on the right.
- Bright Purple and Soft Lavender used sparingly for accents.
- Original CSS-and-typography visual composition only.
- No stock imagery, fake profiles, statistics, awards, logos, or results claims.

### 2. Components

- Create `src/components/sections/hero-section.tsx`:
  - Server component with semantic section and `aria-labelledby`.
  - Two-column desktop composition.
  - Uses `Section`, `Container`, and existing button classes.
- Create `src/components/sections/hero-visual.tsx`:
  - Server component containing the editorial brand-system composition.
  - Uses existing tagline fragments and brand concepts.
  - Marked decorative for assistive technology.
- Create `src/components/sections/hero-reveal.tsx`:
  - Client-only Framer Motion wrapper.
  - One-time entrance animation with configurable delay.
  - Respects `prefers-reduced-motion`.
  - Keeps the homepage and hero layout server-rendered.

### 3. Button System

- Add a minimal `inverse` variant to `src/components/ui/button.tsx` for dark
  sections, avoiding brittle Tailwind class overrides.
- Use `secondary` styling for the primary hero CTA and `inverse` for the
  secondary CTA.
- Use Next.js `Link` with `buttonVariants`; no nested button inside a link.

### 4. Hero Content

- Eyebrow: `PERSONAL BRANDING, REIMAGINED`
- Headline: `Turn your expertise into influence.`
- Paragraph: supplied supporting copy only.
- Primary CTA: `Explore Packages` → `/pricing`
- Secondary CTA: `See Our Work` → `/work`
- Supporting microcopy: `Strategy. Storytelling. Content. Influence.`

### 5. Layout and Styling

- Full-height desktop hero accounting for the 80px navbar.
- Asymmetric messaging/visual grid at desktop and tablet widths.
- Stacked, content-first layout on mobile.
- Balanced headline wrapping, comfortable prose width, and responsive CTAs.
- Controlled glow/gradient accents, subtle border separation, no excessive cards.
- Right visual contains layered panels, typography, rings, and conceptual labels.

### 6. Animation

- Animate eyebrow, headline, paragraph, CTAs, and visual with short one-time reveals.
- No looping or distracting motion.
- Static immediate rendering under reduced motion.
- Page remains a server component; only the reveal wrapper is client-side.

### 7. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Test widths `1440`, `1280`, `1024`, `768`, `390`, and `375`.
- Verify CTA destinations, navbar spacing, headline wrapping, overflow, and hero height.
- Verify animation end state and reduced-motion behavior.
- Capture desktop and mobile screenshots.
- Confirm the navbar and isolated design-system preview remain intact.

## Definition of Done

- Homepage renders the existing navbar followed by the new hero only.
- Hero content and CTA destinations match the supplied copy.
- Original abstract visual composition is responsive and overflow-free.
- Animations respect reduced-motion preferences.
- Lint and production build pass.
- No subsequent homepage sections or unrelated changes are added.

---

# ProfGy — Part 04 Refinement: Hero Balance and Clarity

## Review Findings

- At large desktop sizes the headline reaches `112px`, producing a four-line
  composition where `"into"` becomes a short orphan line.
- The desktop left column is approximately `731px` tall; with the `81px` navbar,
  bottom microcopy falls below a `768px` laptop viewport.
- The visual structure works, but `"Personal brand system"`, `"Strategy"`, and
  `"Content"` can state the offer more directly.
- Mobile has no horizontal overflow and the visual internals do not overlap text.

## Implementation Tasks

### 1. Headline Wrapping

- Keep four desktop lines.
- Locally cap the hero display at `clamp(3.25rem, 8vw, 5.75rem)` without changing
  the global display token.
- At `lg+`, force `"into"` onto its own line so the stack is deterministic:
  `Turn your` / `expertise` / `into` / `influence.`
- Group `"into"` and `"influence."` in the existing soft-lavender palette.
- Below `lg`, remove the forced block so mobile and tablet retain a natural
  three-line wrap.
- Preserve exact headline copy, `text-balance`, and `max-w-[12ch]`.

### 2. Visual Clarity

- Change the top visual label to `"Personal branding"`.
- Change rows to `"Brand strategy"`, `"Storytelling"`, and `"Content creation"`.
- Preserve geometry, numbering, tagline lines, floating throughline, vertical rail,
  rings, palette, and all existing visual treatments.
- Add no imagery, claims, metrics, or new decorative elements.

### 3. Vertical Rhythm

- Headline spacing: `mt-5 sm:mt-6`.
- Paragraph spacing: `mt-6`.
- CTA spacing: `mt-8`.
- Bottom microcopy spacing: `mt-7`.
- Keep full-height desktop centering and existing mobile section padding.

### 4. Mobile Fit

- Keep the natural three-line mobile headline.
- Keep stacked full-width CTAs and the visual below the copy.
- Verify the headline, buttons, rows, floating panel, and rail at `390px` and `375px`.

### 5. Validation

- Check widths/heights `1440x1000`, `1440x900`, `1366x768`, `1280x800`,
  `1024x768`, `390x844`, and `375x812`.
- Confirm no clipped content, stable line counts, unchanged CTA destinations,
  reduced-motion visibility, no horizontal overflow, and no browser errors.
- Capture updated desktop and mobile screenshots.
- Run `pnpm.cmd run lint` and `pnpm.cmd run build`; report actual results.

## Definition of Done

- Four-line desktop headline feels deliberate and balanced.
- Visual labels clearly communicate personal branding, strategy, storytelling,
  and content creation.
- Hero content fits common laptop heights without clipping.
- Mobile layout remains natural and overflow-free.
- Palette, typography, creative direction, and CTA destinations are unchanged.
- Lint and production build pass with no new sections or unrelated changes.

---

# ProfGy — Part 05: Trust & Credibility Section

## Business Context

- ProfGy is emerging and currently has one active client.
- No completed public case studies, testimonials, awards, statistics, years of
  experience, client logos, or guaranteed outcomes exist.
- Trust must be built through positioning, methodology, service quality,
  transparency, and clear editorial craft.

## Path Note

- The brief references `src/app/page.tsx`, but the live homepage is
  `src/app/(site)/page.tsx`.
- Modify the route-group page so the navbar layout remains intact.
- Do not create a duplicate root homepage.

## Implementation Tasks

### 1. Component

- Create `src/components/sections/trust-section.tsx`.
- Keep it server-compatible: no `"use client"`, no new dependencies, no motion
  wrappers.
- Reuse `Section` and `Container`.
- Use custom internal editorial markup rather than `SectionHeading` so headings
  can use Deep Amethyst exactly.

### 2. Editorial Layout

- Use `Section background="lavender" spacing="lg"` with a unique
  `aria-labelledby="trust-heading"`.
- Add a subtle top hairline/gradient transition from the dark hero.
- Use White and Pale Lavender surfaces, Deep Amethyst headings, Bright Purple
  accents, subtle borders, and generous spacing.
- Avoid rounded testimonial cards, fake proof, stock imagery, and dense UI.

### 3. Content Hierarchy

- Eyebrow: `BEYOND CONTENT. BUILDING AUTHORITY.`
- Heading: `Your personal brand deserves more than just content.`
- Supporting paragraph: supplied copy exactly.
- Highlight statement: supplied copy exactly, placed in a restrained white
  editorial panel with a Bright Purple left rule.

### 4. Trust Pillars

- Four approach-only pillars: `Strategy First`, `Storytelling That Connects`,
  `Consistent Creative Execution`, and `Growth With Purpose`.
- Use supplied descriptions exactly.
- Number them `01`–`04`.
- Desktop: four columns. Tablet: two columns. Mobile: one column.
- Distinguish pillars with hairlines, numbering, spacing, and typography; do not
  present them as proof, case studies, or results.

### 5. Brand Statement

- Include: `Your expertise is the foundation. Your story is the connection.
  Your personal brand is the result.`
- Place it as a closing editorial band.
- Use expressive `font-heading` typography with controlled Bright Purple
  highlighting on `foundation`, `connection`, and `result`.

### 6. Homepage Integration

- Import `TrustSection` in `src/app/(site)/page.tsx`.
- Render it immediately after `<HeroSection />`.
- Do not modify the hero, navbar, design-system preview, or any later sections.

### 7. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`; report actual results.
- Inspect at `1440x900`, `1024x768`, `768x1024`, `390x844`, and `375x812`.
- Confirm no horizontal overflow or clipped content.
- Confirm four/two/one column behavior and exact copy.
- Confirm the hero remains first and unchanged, with CTA destinations still
  `/pricing` and `/work`.
- Confirm no browser errors.
- Capture desktop and mobile screenshots.

## Definition of Done

- Trust section is implemented only, directly below the hero.
- Section communicates methodology and transparency without fabricated proof.
- Editorial layout uses existing tokens and avoids generic proof-card patterns.
- Responsive behavior holds at all requested widths.
- Hero and isolated design-system preview remain intact.
- Lint and production build pass.

---

# ProfGy — Part 06: Audience & Problem Section

## Current Integration

- Live homepage: `src/app/(site)/page.tsx`, currently Hero then Trust.
- Insert the new section immediately after `<TrustSection />`.
- Keep the page a server component.
- Trust ends on Pale Lavender with a bottom border; use a White/default
  background for the Audience section to create clear contrast.
- `/contact` is currently only a navigation target and has no route page yet.
  Use the required `/contact` CTA without creating a contact page in Part 06.

## Implementation Tasks

### 1. Component

- Create `src/components/sections/audience-section.tsx`.
- Keep it server-compatible: no `"use client"`, no new dependencies, no motion
  wrappers.
- Reuse `Section`, `Container`, `buttonVariants`, and the existing
  `lucide-react` arrow icon.
- Use custom editorial panels rather than the rounded `Card` primitive.

### 2. Editorial Introduction

- Use `Section spacing="lg" background="default"` with a subtle bottom border
  and `aria-labelledby="audience-heading"`.
- Eyebrow: `Who we work with`.
- Heading: `Your expertise deserves to be recognized.`
- Use a controlled desktop line break before `to be recognized.`
- Supporting paragraph and supporting statement sit in a secondary column on
  desktop and stack on mobile.
- Use Deep Amethyst for the heading and supporting statement; Bright Purple for
  the eyebrow.

### 3. Audience Panels

- Present all four groups with equal treatment:
  `Professionals`, `Founders & Entrepreneurs`, `Content Creators`, `Influencers`.
- Each panel includes supplied headline, challenge, and `How ProfGy helps` copy.
- Use hairline borders, Pale Lavender-tinted surfaces, clear numbering `01–04`,
  and Deep Amethyst solution strips across the bottom.
- Keep panels unlinked; only the closing CTA is interactive.
- Use CSS-only hover transitions on border, background, and a small accent rule.

### 4. Closing CTA

- Statement: `Wherever you are in your journey, your personal brand deserves a
  clear direction.`
- CTA: `Let's Build Your Brand`
- Destination: `/contact`
- Use a secondary outline button and keep it visually quieter than the panels.

### 5. Homepage Integration

- Import `AudienceSection` in `src/app/(site)/page.tsx`.
- Render it after `<TrustSection />`.
- Do not modify Hero, Trust, navbar, design-system preview, or later sections.

### 6. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`; report actual results.
- Inspect at `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm three-section order: Hero, Trust, Audience.
- Confirm two-column panels at `768px+` and one column on mobile.
- Confirm exact copy, CTA href `/contact`, no horizontal overflow, no clipped
  content, unchanged Hero/Trust content, and no browser errors.
- Capture desktop and mobile screenshots if automation succeeds.

## Definition of Done

- Audience section is implemented only, directly after Trust.
- All four audience groups receive equal visual weight and constructive copy.
- Section uses the Amethyst identity while looking distinct from Trust.
- Responsive behavior holds at all requested widths.
- Hero, Trust, navbar, and isolated design-system preview remain intact.
- Lint and production build pass.

---

# ProfGy — Part 07: Homepage Services Section

## Current Integration

- Live homepage: `src/app/(site)/page.tsx`, currently Hero, Trust, Audience.
- Insert the Services section immediately after `<AudienceSection />`.
- Keep the homepage a server component.
- Audience ends on White with a bottom border; use a muted/Pale Lavender surface
  for the Services section to create clear separation.
- `/pricing` and `/contact` remain navigation targets without route pages yet.
  Use the required hrefs without creating those pages in Part 07.

## Implementation Tasks

### 1. Component

- Create `src/components/sections/services-section.tsx`.
- Keep it server-compatible: no `"use client"`, no new dependencies, no client
  state.
- Reuse `Section`, `Container`, `buttonVariants`, Next `Link`, and the existing
  `ArrowRight` icon.
- Define a local typed `services` array with all six categories, descriptions,
  and included activities.
- Use custom editorial panels rather than the rounded `Card` primitive.

### 2. Editorial Introduction

- Use `Section spacing="lg" background="muted"` with a subtle bottom border and
  `aria-labelledby="services-heading"`.
- Eyebrow: `What we do`.
- Heading: `Everything your personal brand needs to stand out.`
- Supporting paragraph uses the supplied copy exactly.
- Supporting statement: `One brand. One clear direction. A complete creative
  system.`
- Place the statement in a Deep Amethyst panel with controlled Bright Purple
  highlighting.

### 3. Six Service Panels

- Implement in this order:
  1. Personal Brand Strategy & Positioning
  2. Content Strategy & Planning
  3. Scriptwriting & Storytelling
  4. Professional Content Production
  5. Video Editing & Motion Graphics
  6. Distribution, Engagement & Optimization
- Use supplied descriptions and included activity lists exactly.
- Use `md:grid-cols-2 xl:grid-cols-3`, alternating White and Pale Lavender
  surfaces, hairline borders, large numbering, and Deep Amethyst titles.
- Keep panels unlinked; only the closing CTAs are interactive.
- Add CSS-only hover transitions on border, background, and a small accent rule.

### 4. Production and Scope Notes

- Add a transparent two-column notes band below the service grid.
- Production model: Bangladesh packages include shooting according to the
  selected package; international packages are remote-production based and
  clients provide their own raw footage.
- Scope note: Paid advertising and media buying are not included in standard
  personal branding packages; do not imply guaranteed views, leads, followers,
  or revenue.

### 5. Closing CTA

- Statement: `Your personal brand is built through every detail. Let's bring them
  together.`
- Primary CTA: `Explore Our Packages` to `/pricing`.
- Secondary text link: `Have a specific vision? Let's talk.` to `/contact`.
- Keep the text link visually quieter than the primary CTA.

### 6. Homepage Integration

- Import `ServicesSection` in `src/app/(site)/page.tsx`.
- Render it after `<AudienceSection />`.
- Do not modify Hero, Trust, Audience, navbar, design-system preview, or later
  sections.

### 7. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`; report actual results.
- Inspect at `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm four-section order: Hero, Trust, Audience, Services.
- Confirm six panels, exact copy, notes, CTA hrefs, three/two/one column behavior,
  no horizontal overflow, no clipped content, unchanged previous sections, and
  no browser errors.
- Capture desktop and mobile screenshots if automation succeeds.

## Definition of Done

- Services section is implemented only, directly after Audience.
- Six services communicate a complete personal branding system without
  overwhelming technical detail.
- Production model and advertising scope are transparent.
- Section uses the Amethyst identity while looking distinct from prior sections.
- Responsive behavior holds at all requested widths.
- Hero, Trust, Audience, navbar, and isolated design-system preview remain intact.
- Lint and production build pass.

# Part 08 — ProfGy Authority Engine / Our Process Section

## Objective

Implement only the ProfGy Authority Engine / Our Process section directly after
Services. Explain the seven-stage working methodology from discovery through
continuous optimization without promising guaranteed growth or business
outcomes.

## Placement

- Homepage order becomes:
  1. Navbar
  2. Hero
  3. Trust & Credibility
  4. Audience & Problem
  5. Services
  6. ProfGy Authority Engine / Our Process
- Modify the actual route-group homepage at `src/app/(site)/page.tsx`, not
  `src/app/page.tsx`.
- Do not build Portfolio, Pricing, Testimonials, FAQ, final CTA, or Footer.
- `/pricing` and `/contact` remain CTA targets without route pages in Part 08.

## Implementation Tasks

### 1. Components

- Create `src/components/sections/process-section.tsx` as a server component.
- Create `src/components/sections/process-reveal.tsx` as a small client wrapper
  for progressive-enhancement scroll reveals.
- Reuse `Section`, `Container`, `SectionHeading`, `buttonVariants`, Next `Link`,
  and Lucide icons.
- Add no dependencies.

### 2. Editorial Introduction

- Use `Section spacing="lg" background="dark"` with
  `aria-labelledby="process-heading"` and `id="process"`.
- Eyebrow: `THE PROFGY AUTHORITY ENGINE`.
- Heading: `A clear process. A stronger personal brand.`
- Supporting paragraph: `From understanding your identity to refining your
  digital presence, every stage works together to build a personal brand with
  direction and purpose.`
- Include the positioning line `From expertise to influence.` and the supplied
  supporting paragraph in a bordered editorial panel.
- Include the sequence: `Discover. Position. Strategize. Create. Distribute.
  Engage. Optimize.`

### 3. Seven-Stage Timeline

- Implement in this exact order:
  1. Discover — Understand what makes you valuable.
  2. Position — Define what makes you different.
  3. Strategize — Give your brand a clear direction.
  4. Create — Turn your ideas into meaningful content.
  5. Distribute — Put your content where your audience is.
  6. Engage — Build meaningful audience relationships.
  7. Optimize — Learn, improve and move forward.
- Use the supplied descriptions and four key activities per stage.
- Desktop at `xl`: central vertical spine with alternating left/right panels.
- Below `xl`: single left-aligned vertical rail.
- Each stage includes a numbered node, stage name, headline, description,
  activity list, and connector rules.
- Use square editorial borders, subtle dark panel alternation, and a Pale
  Lavender final stage panel. Avoid generic rounded SaaS cards.
- Mark rails, nodes, and connectors `aria-hidden`.
- Add subtle CSS-only hover emphasis on panel borders and connector rules.
- Keep all methodology language descriptive; do not guarantee views, leads,
  followers, revenue, or business results.

### 4. Closing CTA

- Statement: `Every strong personal brand starts with a clear direction.`
- Supporting text: `Let's build yours with a process designed around your
  identity, expertise and goals.`
- Primary CTA: `Explore Our Packages` to `/pricing`.
- Secondary CTA: `Start a Conversation` to `/contact`.
- Use existing button variants and link components.

### 5. Motion

- Use `ProcessReveal` to observe `[data-process-stage]` descendants and add
  reveal state on scroll.
- Keep content visible without JavaScript and under `prefers-reduced-motion`.
- Reveal with restrained opacity and vertical translation only; connectors stay
  static for clarity.
- Do not add another Framer Motion boundary.

### 6. Homepage Integration

- Import `ProcessSection` in `src/app/(site)/page.tsx`.
- Render it immediately after `<ServicesSection />`.
- Do not modify Hero, Trust, Audience, Services, navbar, or design-system
  preview.

### 7. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`; report actual results.
- Inspect at `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm five-section order, seven stages, exact copy, activity counts, CTA
  hrefs, alternating timeline at large widths, single-sided rail below `xl`, no
  overflow or clipping, reduced-motion behavior, and unchanged prior sections.
- Confirm `/pricing` and `/contact` remain `404` and `/design-system` stays
  isolated.
- Capture desktop, tablet, and mobile screenshots if automation succeeds.

## Definition of Done

- Authority Engine is implemented only, directly after Services.
- Seven stages read clearly as one connected methodology.
- Section is visually distinctive while using the Amethyst design system.
- Responsive behavior holds at all requested widths.
- Previous sections and the isolated design-system preview remain intact.
- Lint and production build pass.

# Part 08 Refinement — Authority Engine Introduction Emphasis

## Objective

Refine the existing Authority Engine section to match the revised Part 08 brief
without rebuilding the validated timeline, stage content, animation, or CTAs.

## Changes

### 1. Introduction Copy

- Replace the Process `SectionHeading` description with:
  `Building a recognizable personal brand takes more than creating content. It
  requires a clear direction, meaningful storytelling, consistent execution and
  continuous improvement.`
- Remove the now-redundant older introduction paragraph from the side panel.

### 2. Highlighted Statement

- Promote `From expertise to influence.` from a small uppercase label into a
  prominent heading-style statement.
- Keep the seven-stage sequence below a divider in the same bordered panel.
- Preserve the Bright Purple left rule and translucent dark panel treatment.

### 3. Preserve Existing Work

- Keep the current richer client-facing stage descriptions. They cover every
  point in the revised brief and read naturally for website visitors.
- Keep all seven stage names, headlines, activities, ordering, timeline layout,
  final Pale Lavender stage, scroll reveal, reduced-motion behavior, and CTAs.
- Do not modify Hero, Trust, Audience, Services, navbar, or the design-system
  preview.
- Do not add dependencies or another Framer Motion boundary.

### 4. Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Recheck `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm revised intro copy, highlighted statement styling, seven stages,
  timeline alignment, no overflow or clipping, reveal/reduced-motion behavior,
  unchanged previous sections, and CTA hrefs.
- Recapture desktop, tablet, and mobile screenshots.

## Definition of Done

- Revised introduction and highlighted statement are implemented.
- Existing Part 08 timeline and content remain intact.
- Responsive validation and production build pass.

# Part 09 — Portfolio & Creative Work

## Objective

Add a Portfolio section immediately after the Authority Engine. Communicate
ProfGy's creative capability honestly while the current client project remains in
progress. Do not fabricate projects, client names, testimonials, metrics, logos,
screenshots, or completed case studies.

## Scope

- Build only the Portfolio section and its homepage integration.
- Do not build Pricing, Testimonials, FAQ, a final CTA section, or Footer.
- Do not create a case-study detail page.
- Do not modify Hero, Trust, Audience, Services, Process, navbar, or the isolated
  design-system preview.
- Do not add dependencies.

## Content

### Introduction

- Eyebrow: `SELECTED WORK & CREATIVE THINKING`
- Heading: `Ideas deserve to be seen.`
- Supporting paragraph: `Every personal brand has a story worth telling. We bring
  together strategic thinking, creative direction and visual storytelling to
  make that story recognizable.`
- Statement: `A closer look at how we think, create and build personal brands.`
- Include a discreet transparency note: `Client work is currently in progress.
  The panels below represent our creative capabilities, not completed case
  studies.`

### Capability Presentations

Use these categories in order with the supplied descriptions and focus lists:

1. `CONTENT PRODUCTION` - Professionally crafted video content designed to
   communicate expertise, personality and ideas. Focus: short-form video
   content, creative content concepts, professional video production, motion
   graphics and visual storytelling, platform-specific content formats.
2. `BRAND STORYTELLING` - Transforming personal experiences, expertise and ideas
   into meaningful brand narratives. Focus: personal brand narratives, content
   storytelling, messaging and voice, story structure and hooks, audience
   connection.
3. `CREATIVE DIRECTION` - Developing a consistent creative identity that makes a
   personal brand recognizable. Focus: visual identity direction, content
   aesthetics, typography and layout direction, creative concept development,
   brand consistency.

### Closing CTA

- Statement: `Good work starts with a good story.`
- Supporting text: `Have a story, expertise or vision worth sharing? Let's turn
  it into a distinctive personal brand.`
- Primary CTA: `Let's Work Together` to `/contact`.
- Secondary CTA: `Explore Our Services` to `/services`.

## Design

- Use `Section spacing="lg" background="default"` with `id="work"`,
  `aria-labelledby="portfolio-heading"`, `scroll-mt-20`, and a bottom hairline.
- Header: two-column editorial split at `lg`.
- Transparency note: small bordered band below the introduction.
- Capability grid:
  - Mobile: single column.
  - Tablet: Content Production and Brand Storytelling side by side; Creative
    Direction full width.
  - Desktop: 12-column asymmetric grid. Content Production spans 7 columns,
    Brand Storytelling spans 5 with a downward offset, and Creative Direction
    spans 10 columns starting at column 3.
- Use square visual plates and hairline rules rather than generic rounded SaaS
  cards.
- Create CSS-only capability compositions because no approved portfolio assets
  exist:
  - Content Production: layered frame outlines, play mark, and typographic
    labels on Deep Amethyst.
  - Brand Storytelling: oversized quotation mark, narrative rules, and
    `VOICE / ARC / MEANING` labels on Pale Lavender.
  - Creative Direction: modular art-direction board with type specimen, color
    swatches, form studies, and `TYPE / COLOR / FORM / MOTION` labels on Royal
    Purple.
- Mark decorative compositions `aria-hidden`.
- Use restrained CSS-only hover emphasis; no new client component or animation
  boundary.
- Use existing Amethyst tokens, `Section`, `Container`, `buttonVariants`, Next
  `Link`, and Lucide icons.

## Future Case-Study Architecture

Create `src/config/portfolio.ts` with:

- `PortfolioPermissionStatus` of `approved`, `pending`, or `private`.
- `PortfolioMedia` for approved image/video source, alt text, and optional
  caption.
- `PortfolioProject` with slug, title, optional client name, industry, summary,
  challenge, brand strategy, creative approach, deliverables, media, optional
  verified results, and permission status.
- An intentionally empty `portfolioProjects` array.

Do not add example project data. Only approved projects may render in the future.

## Files

- Create `src/components/sections/portfolio-section.tsx`.
- Create `src/config/portfolio.ts`.
- Modify `src/app/(site)/page.tsx` to render `PortfolioSection` after
  `ProcessSection`.
- Append this plan to `plan.md`.

## Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Inspect at `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm:
  - Six main sections in the correct order.
  - Three capabilities in the correct order with exact descriptions and five
    focus items each.
  - No portfolio images, fabricated projects, client names, metrics,
    testimonials, awards, or guaranteed results.
  - Asymmetric desktop layout, balanced tablet composition, and single-column
    mobile layout.
  - No horizontal overflow or clipped text.
  - CTA labels and `/contact` and `/services` destinations.
  - Previous sections unchanged.
  - `/design-system` remains isolated.
  - `/services`, `/contact`, and `/pricing` remain `404`.
- Capture desktop, tablet, and mobile screenshots.

## Definition of Done

- Portfolio section is implemented only, directly after Process.
- Creative capability is communicated honestly without fabricated social proof.
- Future case-study architecture exists but renders nothing until approved work
  is added.
- Responsive validation and production build pass.

---

# Part 10 — Pricing & Packages

## Objective

Add a Pricing & Packages section immediately after Portfolio with a
Bangladesh/International market switch. Show accurate package pricing,
deliverables, comparison details and commercial terms without fabricated
discounts, guarantees, or social proof.

## Scope

- Build only Pricing and its homepage integration.
- Do not build Testimonials, FAQ, final CTA, Footer, or the contact form.
- Do not modify Hero, Trust, Audience, Services, Process, Portfolio, navbar, or
  the isolated design-system preview.
- Do not add dependencies.
- `/contact`, `/pricing`, and `/services` remain route targets without pages.
- Keep query-string CTA links to `/contact?...` for future contact integration.

## Content

### Introduction

- Eyebrow: `INVEST IN YOUR PERSONAL BRAND`
- Heading: `The right strategy deserves the right investment.`
- Supporting paragraph: `Choose a personal branding package designed around your
  goals, content needs and growth journey.`
- Statement: `Clear deliverables. Strategic execution. A consistent approach to
  building your personal brand.`

### Market Model

- Bangladesh: `Full-Service Personal Branding`; physical content shooting is
  included according to the selected package.
- International: `Remote Personal Branding`; clients provide raw footage, with
  remote recording guidance and production direction from ProfGy.
- All packages: monthly pricing and a minimum three-month commitment.

### Bangladesh Packages

1. Starter — `৳30,000/month`; positioning `A structured starting point for
   building your personal brand.`; CTA `Get Started`; deliverables: Personal
   brand strategy; Content planning; 8 short-form videos per month;
   Scriptwriting; Monthly content shoot; Video editing; Covers and captions;
   Distribution across 3 platforms.
2. Growth — `৳50,000/month`; positioning `A more strategic and consistent
   approach to building your personal brand.`; CTA `Choose Growth`; deliverables:
   Personal brand positioning and strategy; Audience and competitor research;
   Monthly content strategy; 12 short-form videos per month; Scriptwriting and
   hook development; Professional monthly shooting session; Shooting direction
   and production; Video editing and motion graphics; Covers and captions;
   Distribution across 5 platforms; Engagement and lead-generation strategy;
   Monthly performance report and optimization.
3. Authority — `৳80,000/month`; positioning `A comprehensive personal branding
   partnership for people ready to build a stronger digital presence.`; CTA
   `Choose Authority`; deliverables: Complete personal brand strategy; Advanced
   audience research; 16–20 short-form videos per month; Professional content
   shooting; Advanced production and creative direction; Premium editing and
   motion graphics; Multi-platform distribution; Engagement and lead-generation
   strategy; Monthly performance analysis; Strategy consultation and
   optimization.

### International Packages

1. Starter — `$750/month`; positioning `A strategic starting point for developing
   a recognizable personal brand remotely.`; CTA `Get Started`; deliverables:
   Personal brand strategy; Content planning; 8 short-form videos per month;
   Scriptwriting and hook development; Video editing and motion graphics; Content
   covers; Distribution across 3 platforms; Monthly performance report.
2. Growth — `$1,500/month`; positioning `A complete remote content system for
   consistent personal brand development.`; CTA `Choose Growth`; deliverables:
   Personal brand positioning and strategy; Audience and competitor research;
   Monthly content strategy; 12 short-form videos per month; Scriptwriting and
   hook engineering; Remote shooting guidance; Professional editing and motion
   graphics; Content covers and captions; Distribution across 5 platforms;
   Engagement and lead-generation strategy; Monthly analytics and optimization.
3. Authority — `$2,500/month`; positioning `A premium remote personal branding
   partnership with deeper strategic and creative involvement.`; CTA
   `Choose Authority`; deliverables: Complete personal brand strategy; Advanced
   audience and competitor research; 16–20 short-form videos per month; Premium
   scriptwriting and storytelling; Remote production direction; Advanced video
   editing and motion graphics; Multi-platform content distribution; Engagement
   and lead-generation strategy; Performance testing and optimization; Monthly
   strategy consultation.

### CTA Destinations

- `/contact?market=bangladesh&package=starter`
- `/contact?market=bangladesh&package=growth`
- `/contact?market=bangladesh&package=authority`
- `/contact?market=international&package=starter`
- `/contact?market=international&package=growth`
- `/contact?market=international&package=authority`
- Secondary CTA: `Need something different?` with
  `Let's discuss a custom solution` to `/contact`.

### Commercial Terms

- Minimum commitment: 3 months.
- Pricing is monthly.
- Bangladesh packages include shooting according to the selected package.
- International packages are remote-production based.
- International clients must provide raw footage.
- Paid advertising and media buying are not included.
- Additional production, travel and special requirements may be quoted separately.
- Results, views, followers, leads and revenue are not guaranteed.
- Strategy is continuously optimized based on available performance insights.

## Design

- Use `Section spacing="lg" background="muted"` with `id="pricing"`,
  `aria-labelledby="pricing-heading"`, `scroll-mt-20`, and a bottom hairline.
- Header: two-column editorial split at `lg`; statement in a bordered panel.
- Market switch: native radio inputs in a fieldset, Bangladesh selected by
  default, visible focus treatment, and a polite live summary.
- Cards:
  - Starter: white surface.
  - Growth: Deep Amethyst surface, `MOST POPULAR` badge, elevated shadow, and
    secondary CTA for contrast.
  - Authority: Pale Lavender surface.
  - All CTAs use the same full-width geometry.
- Comparison:
  - Semantic, market-aware table at `md+`.
  - Stacked package rows on mobile with no horizontal scrolling.
  - Rows: video quantity, strategy depth, research, production involvement,
    distribution scope, reporting and optimization.
- Terms: readable body text in a two-column list rather than tiny footnotes.
- Use existing Amethyst tokens, `Section`, `Container`, `buttonVariants`,
  `Badge`, Next `Link`, and Lucide icons.
- No fake discounts, crossed-out prices, limited-time offers, guarantees, or
  unsupported claims.

## Files

- Create `src/config/pricing.ts`.
- Create `src/components/sections/pricing-experience.tsx` as the client market
  selector, cards, and comparison.
- Create `src/components/sections/pricing-section.tsx` as the server section
  shell, introduction, terms, and custom CTA.
- Modify `src/app/(site)/page.tsx` to render `PricingSection` after
  `PortfolioSection`.
- Append this plan to `plan.md`.

## Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Inspect at `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm:
  - Seven main sections in the correct order.
  - Bangladesh is selected by default and switching updates packages,
    comparison, model note, and CTA destinations.
  - Exact prices, package names, deliverable counts, CTA labels, and terms.
  - Growth card is visually emphasized without misleading claims.
  - No horizontal overflow, clipped text, browser errors, or dependency changes.
  - Previous sections and `/design-system` remain intact.
  - `/services`, `/contact`, and `/pricing` remain `404`.
- Capture desktop, tablet, and mobile screenshots for both markets.

## Definition of Done

- Pricing section is implemented only, directly after Portfolio.
- Both markets, all three packages, comparison rows, commercial terms, and
  custom-solution CTA are complete and accessible.
- Responsive validation and production build pass.
- No later sections, contact page, or unrelated changes are added.

---

# Part 11 — Testimonials & Social Proof

## Objective

Add a premium credibility and social-proof section immediately after Pricing.
Since ProfGy has no approved public testimonials, completed case studies,
verified metrics, or client quotes, the section must build trust through working
philosophy, strategic approach, and transparent delivery standards. Do not
invent testimonials, client names, logos, ratings, statistics, or success
stories, and do not present the ongoing client project as a completed result.

## Scope

- Build only the Testimonials & Social Proof section and its homepage integration.
- Do not build FAQ, final CTA, Footer, Contact page, or additional pages.
- Do not add new pricing features or modify previous sections.
- Do not modify the isolated design-system preview.
- Do not add dependencies.

## Content

### Introduction

- Eyebrow: `THE PROF GY DIFFERENCE`
- Heading: `Trust is built through the work.`
- Description: `Building a personal brand takes more than posting content. It
  takes a clear strategy, consistent execution, and a team that understands what
  makes your voice worth hearing.`

### Credibility Pillars

1. `01 — Strategy Before Content` — `Every strong personal brand starts with
   clarity. We define your positioning, audience, message, and content direction
   before production begins.`
2. `02 — Consistency With Purpose` — `Consistent content matters when every piece
   has a reason to exist. Our process connects storytelling, creative production,
   and platform distribution.`
3. `03 — Transparent Collaboration` — `From planning to publishing, we keep the
   process structured, communication clear, and decisions connected to your brand
   objectives.`

## Design

- Use `Section spacing="lg" background="default"` with `id="difference"`,
  `aria-labelledby="testimonials-heading"`, `scroll-mt-20`, and a subtle bottom
  hairline.
- Header: two-column editorial split at `lg`; statement in a Pale Lavender panel
  with a Bright Purple left rule.
- Three pillar cards with large `01`–`03` markers, Lucide icons, hairline
  borders, alternating White/Pale Lavender surfaces, Deep Amethyst titles, and
  controlled hover emphasis.
- No stock portraits, fake client photos, fake quotes, stars, logos, counts, or
  metrics. Avoid a testimonial carousel at this stage.
- Keep the layout visually connected to the preceding Pricing section while
  looking distinct from earlier sections.
- Reuse existing Amethyst tokens, `Section`, `Container`, `cn`, and Lucide icons.

## Future Testimonial Readiness

- Create `src/config/testimonials.ts` with typed `TestimonialPermissionStatus`,
  `Testimonial`, and an intentionally empty `testimonials` array.
- Filter to `approved` testimonials in the section and render a client-voices
  block only when at least one approved testimonial exists.
- Do not render empty testimonial cards or fabricated examples.

## Motion and Accessibility

- Create `src/components/sections/testimonials-reveal.tsx` as a small client
  wrapper using Framer Motion `whileInView` with a one-time reveal.
- Respect `prefers-reduced-motion` by disabling transforms and duration.
- Use semantic `section`, `h2`, `article`, and `h3` elements; mark decorative
  icons and rules `aria-hidden`.
- Maintain sufficient color contrast and avoid screen-reader noise.

## Responsive Behavior

- Header stacks below `lg` and uses an editorial split at `lg+`.
- Pillars: one column on mobile, two columns at `md` with the third spanning both,
  and three columns at `lg+`.
- Check `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `375px`.
- No horizontal overflow, clipped content, or overlapping decoration.

## Files

- Create `src/config/testimonials.ts`.
- Create `src/components/sections/testimonials-reveal.tsx`.
- Create `src/components/sections/testimonials-section.tsx`.
- Modify `src/app/(site)/page.tsx` to render `TestimonialsSection` after
  `PricingSection`.
- Append this plan to `plan.md`.

## Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Inspect at `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and
  `375x812`.
- Confirm eight-section order, exact copy, three/two/one column behavior, no
  horizontal overflow or clipped content, reduced-motion behavior, and unchanged
  prior sections.
- Confirm no fabricated social proof, client claims, ratings, logos, or metrics
  appear.
- Capture desktop, tablet, and mobile screenshots if automation succeeds.

## Definition of Done

- Testimonials & Social Proof section is implemented only, directly after Pricing.
- Credibility is communicated through philosophy and process, not fabricated proof.
- Future testimonial architecture exists but renders nothing until approved quotes
  are added.
- Responsive validation and production build pass.
- Previous sections and the isolated design-system preview remain intact.

---

# Part 12 — FAQ Section

## Objective

Add a premium, accessible FAQ section immediately after the Testimonials &
Social Proof section. Answer common personal-branding questions clearly and
honestly, without unsupported claims, fake proof, or invented timelines.

## Scope

- Build only the FAQ section and its homepage integration.
- Do not build Final CTA, Footer, Contact page, additional pages, or new
  services/pricing packages.
- Do not modify previous sections or the isolated design-system preview.
- Do not add dependencies.
- Update the live homepage route `src/app/(site)/page.tsx`; `src/app/page.tsx`
  does not exist in this route-group structure.

## Content

### Introduction

- Eyebrow: `GOT QUESTIONS?`
- Heading: `Everything you need to know.`
- Description: `Choosing the right personal branding partner is an important
  decision. Here are answers to the questions we hear most often.`

### FAQ Items

Implement all 12 supplied Q&A items in order:
1. What does ProfGy do?
2. Who is ProfGy's service designed for?
3. What is included in a monthly package?
4. What is the difference between Bangladesh and International packages?
5. How many videos will I receive each month?
6. Do I need to provide my own footage?
7. How long do I need to work with ProfGy?
8. Are paid advertisements included?
9. Do you guarantee views, followers, or leads?
10. Can I request a custom package?
11. How does the onboarding process work?
12. What happens if I need additional production or special requirements?

Preserve supplied copy exactly. Do not claim a specific onboarding duration or
turnaround time.

### Closing Prompt

- `Still have questions?`
- `Let's talk about what your personal brand needs.`
- CTA: `Talk to Our Team` linking to existing `/contact` route target.

## Design

- Use `Section spacing="lg" background="muted"` with `id="faq"`,
  `aria-labelledby="faq-heading"`, `scroll-mt-20`, and subtle hairline.
- Desktop: two-column editorial layout; left intro/contact prompt, right
  accordion. Tablet/mobile: stacked.
- Clean accordion with plus/minus indicator, restrained transitions, Deep
  Amethyst/Amethyst/Bright Purple accents, and Pale Lavender/white surfaces.
- Avoid generic FAQ templates, excessive gradients, and decorative clutter.

## Data and Behavior

- Create `src/config/faq.ts` with typed `FaqItem` (`id`, `question`, `answer`)
  and a maintainable `faqItems` array.
- Create `src/components/sections/faq-accordion.tsx` as a client component with
  React state for a single active item.
- Clicking expands/collapses; only one item open at a time.
- Use semantic button controls with `aria-expanded`, `aria-controls`, panel ids,
  `role="region"`, and `aria-labelledby`.
- Keep keyboard accessibility and visible focus states. Respect
  `prefers-reduced-motion`.

## Files

- Create `src/config/faq.ts`.
- Create `src/components/sections/faq-accordion.tsx`.
- Create `src/components/sections/faq-section.tsx`.
- Modify `src/app/(site)/page.tsx` to render `FaqSection` after
  `TestimonialsSection`.
- Append this plan to `plan.md`.

## Validation

- Run `pnpm.cmd run lint` and `pnpm.cmd run build`.
- Check TypeScript, imports, and component paths.
- Test accordion open/close, single-open behavior, keyboard activation, and ARIA
  state updates.
- Check responsive layouts at `1440`, `1280`, `1024`, `768`, `390`, `375`.
- Confirm FAQ appears immediately after Testimonials and prior sections remain
  unchanged.

## Definition of Done

- FAQ section is implemented only, directly after Testimonials & Social Proof.
- All 12 FAQ items are present with exact supplied copy.
- Accordion is accessible, keyboard usable, responsive, and reduced-motion aware.
- Lint and production build pass.

# Part 13 — Final CTA Section

## Objective

- Build a visually striking final homepage CTA after `FaqSection`.
- Create only `FinalCtaSection` and required homepage integration.

## Content

- Eyebrow: `YOUR NEXT CHAPTER STARTS HERE`
- Heading: `Your expertise deserves to be seen.`
- Supporting text: `Let's turn what you know, what you do, and what makes you different into a personal brand people recognize, trust, and remember.`
- Primary CTA: `Build My Personal Brand`
- Secondary CTA: `Explore Our Packages`
- Supporting line: `Strategic thinking. Consistent execution. Meaningful influence.`

## Design

- Deep Amethyst/Royal Purple atmosphere, bold editorial typography, strong contrast, restrained glow/decorative type, no generic SaaS banner.
- Use `Section` dark treatment, `Container`, semantic links with `buttonVariants`.
- Decorative elements are `aria-hidden`, pointer-events none, behind content; no stock photos, fake portraits/metrics/logos, or unverified claims.

## Routing

- Primary CTA links to existing `/contact` target (site-wide convention); do not create contact page/route.
- Secondary CTA links to existing same-page `#pricing` anchor.

## Behavior and Accessibility

- Semantic section, meaningful heading hierarchy, clear accessible link names, visible focus, sufficient contrast.
- Restrained Framer Motion reveal; respect `prefers-reduced-motion`; minimal client JS.
- Responsive at 1440, 1280, 1024, 768, 390, 375; no horizontal overflow; CTAs stack on small mobile.

## Files

- Create `src/components/sections/final-cta-section.tsx`.
- Create `src/components/sections/final-cta-reveal.tsx` if needed for restrained motion.
- Modify `src/app/(site)/page.tsx` to render `FinalCtaSection` after `FaqSection`.
- Append this plan to `plan.md`.

## Validation

- Run `pnpm.cmd run lint`, `pnpm.cmd run build`, and TypeScript check.
- Verify imports, `/contact` and `#pricing` targets, responsive layouts, overflow, keyboard/focus, reduced motion.

## Scope Boundaries

- Do not build Footer, Contact page, About, Services, or additional homepage sections.

# Part 14 — Global Footer

## Objective

- Build a premium, responsive global footer.
- Create `src/components/layout/footer.tsx` and integrate it once in the public site layout.

## Layout

- Brand column: existing text-based `ProfGy` mark, supplied brand description, and `siteConfig.tagline`.
- Explore column: valid links only — Home `/`, Services `#services-heading`, Our Process `#process`, Work `#work`, Pricing `#pricing`, FAQ `#faq`, Contact `#final-cta`. Omit About because no route or section exists.
- Services column: exact established services from `services-section.tsx`, plus a “View all services” link to `#services-heading`.
- Contact column: no invented contact details; use “Let's talk about your brand” CTA to `#final-cta` and existing markets from `siteConfig`.
- Bottom bar: subtle divider, dynamic copyright year, and `siteConfig.industry`.

## Design

- Deep Amethyst background with lavender/white text, thin accent line, restrained glow, editorial typography, generous spacing.
- Four columns on desktop, two on tablet with brand/contact spanning full width, one on mobile.
- Visually connect with the Final CTA without duplicating its oversized decorative treatment.

## Routing and Data

- Use only existing routes and anchors; do not create broken links.
- No verified email, phone, location, or social URLs exist, so omit contact details and social links. Do not add fake legal links.
- Use `siteConfig.name`, `siteConfig.tagline`, `siteConfig.markets`, and `siteConfig.industry`.

## Files

- Create `src/components/layout/footer.tsx`.
- Modify `src/app/(site)/layout.tsx` to render `Footer` after `{children}`.
- Append this plan to `plan.md`.

## Accessibility

- Semantic `<footer>`, labeled footer navigation, meaningful link names, global focus-visible styles, sufficient contrast, decorative elements hidden from assistive technology.

## Validation

- Run `pnpm.cmd run lint`, `pnpm.cmd exec tsc --noEmit`, and `pnpm.cmd run build`.
- Verify footer renders exactly once on `/`.
- Verify all footer hrefs resolve to `/` or existing anchor IDs.
- Verify the copyright year is dynamic.
- Check responsive layouts at 1440, 1280, 1024, 768, 390, 375; no horizontal overflow or clipped content.

## Scope Boundaries

- Do not build Contact, About, Services, Privacy Policy, or Terms pages.
- Do not add social accounts or additional homepage sections.

# Part 15 — Homepage Integration & Quality Audit

## Objective

- Audit the complete homepage without rebuilding working sections.
- Preserve the established ProfGy visual identity, approved pricing, and business constraints.
- Fix navigation, contrast, content consistency, metadata, and responsive defects.
- Verify the rendered homepage at all required breakpoints.

## Homepage Inventory

- Navbar, Hero, Trust, Audience, Services, Process, Portfolio, Pricing, Difference, FAQ, Final CTA, Footer.
- Actual route is `src/app/(site)/page.tsx`; footer is integrated once in `src/app/(site)/layout.tsx`.
- No sections are missing or duplicated. Approved portfolio and testimonial arrays are intentionally empty.

## Navigation and Contact Fallback

- Replace nonexistent route links with existing same-page anchors.
- Services -> `#services-heading`; Process -> `#process`; Work -> `#work`; Pricing -> `#pricing`.
- Rename About to Why ProfGy and link to `#difference`.
- Rename the primary nav CTA to Start Your Brand and link to `#final-cta`.
- Point all contact CTAs and pricing package CTAs to `#final-cta`.
- Final CTA primary action links to `#process` as See How We Work; secondary links to `#pricing`.
- Report the absence of a real contact destination as a remaining business requirement.

## Design and Accessibility

- Replace `text-bright-purple` text labels on light backgrounds with `text-amethyst` to meet contrast requirements.
- Keep bright purple on dark backgrounds and in the footer.
- Fix "The Prof Gy difference" to "The ProfGy difference".
- Increase tap height for standalone text links.
- Replace the hero visual's mono font with the established heading font and tabular numerals.
- Preserve focus-visible styles, reduced-motion behavior, semantic structure, and decorative aria-hidden treatment.

## SEO

- Update the site title to "ProfGy — Build Your Personal Brand. Own Your Influence."
- Update the description to the approved service summary.
- Add Open Graph title, description, type, and site name.
- Do not add a canonical URL or domain without approved information.

## Files

- Modify `src/config/navigation.ts`, `src/config/site.ts`, `src/config/pricing.ts`, and `src/app/layout.tsx`.
- Modify Hero, Audience, Services, Process, Portfolio, Pricing, Testimonials, FAQ, Final CTA, Trust, and Hero Visual components.
- Do not modify the footer unless browser testing finds a defect.

## Validation

- Run `pnpm.cmd run lint`, `pnpm.cmd exec tsc --noEmit`, and `pnpm.cmd run build`.
- Verify all internal links resolve to `/` or existing anchor IDs.
- Test desktop and mobile navigation, pricing market selector, FAQ accordion, buttons, focus, and reduced motion.
- Inspect rendered pages at 1920, 1440, 1280, 1024, 768, 390, and 375.
- Check console errors, hydration warnings, metadata, heading structure, overflow, clipping, and tap targets.

## Scope Boundaries

- Do not build Contact, About, Services, Privacy Policy, or Terms pages.
- Do not invent contact details, testimonials, client work, metrics, ratings, awards, or results.
- Do not change approved pricing or add unrelated dependencies.
# Part 16 � About Page

## Objective

- Build a premium editorial About page at /about without rebuilding the homepage.
- Reuse the existing site layout, Navbar, Footer, design tokens, and component patterns.
- Communicate ProfGy's identity, purpose, philosophy, and approach with no fake proof.

## Route and Architecture

- Route: src/app/(site)/about/page.tsx (inside site route group to reuse existing Navbar/Footer layout).
- Reusable sections: src/components/about/.
- Keep content factual and aligned with approved ProfGy positioning.

## Navigation / Shared Links

- Ensure main navigation includes an About link to /about.
- Normalize shared CTA/hash destinations to root-safe paths (/#...) so Navbar/Footer/About CTAs work from /about.
- Do not duplicate Navbar/Footer.

## Page Structure

1. About Hero (ABOUT PROF GY) with editorial dark visual, two CTAs.
2. The Brand Story (WHY PROF GY EXISTS) with editorial copy block.
3. Mission & Vision (two contrasting blocks).
4. Our Philosophy (WHAT WE BELIEVE) with four principles.
5. The ProfGy Authority Engine (OUR APPROACH) using existing 7-stage methodology.
6. Who We Work With (four audience categories).
7. What Makes Our Approach Different (six highlights + scope note).
8. Closing CTA (Let's Work Together / Explore Our Packages).

## Content / Constraints

- No founder story, founding date, team members, testimonials, client names, stats, or fabricated results.
- No fake portraits/photos; use abstract/editorial visuals only.
- Delivery scope depends on selected package and market.
- No contact/services/process/portfolio page builds.

## SEO

- Page metadata title: About ProfGy | Personal Branding Agency
- Description: Discover ProfGy's philosophy, mission, and strategic approach to building personal brands through positioning, storytelling, content creation, and distribution.
- No canonical domain invented.

## Validation

- pnpm.cmd run lint
- pnpm.cmd exec tsc --noEmit
- pnpm.cmd run build
- Verify /about renders, nav/footer once, CTA/anchor destinations, responsive behavior, and no console errors.

# Part 17 � Dedicated Services Page

## Objective

- Build a dedicated Services page at /services without rebuilding existing pages.
- Explain ProfGy's services in detail, show how they connect, and guide visitors to packages or consultation.
- Keep positioning premium/full-service and consistent with homepage, About, pricing, and FAQ.

## Route and Architecture

- Route: src/app/(site)/services/page.tsx (site route group reuses Navbar/Footer layout).
- Components: src/components/services/.
- Reuse existing UI primitives and FAQ accordion.

## Navigation

- Main nav Services points to /services.
- Footer Services links point to /services.
- Cross-route CTAs use root-safe /#... destinations.

## Page Structure

1. Services Hero (WHAT WE DO) with #service-overview and /#pricing CTAs.
2. Service Overview (OUR CAPABILITIES) with six core service categories.
3. How the Services Connect (THE BIGGER PICTURE) using ProfGy Authority Engine stages.
4. Delivery Models (BUILT FOR YOUR MARKET) for Bangladesh and International.
5. Deliverables at a Glance (8 / 12 / 16�20 monthly videos + package/market notes).
6. Who These Services Are For (four audience cards).
7. FAQ Preview (three questions, answers consistent with existing FAQ).
8. Final CTA (Start a Conversation / Explore Packages).

## Content / Constraints

- No guarantees, fake results, fake photos, or invented claims.
- International = remote-production; clients provide raw footage; no physical shooting implied.
- Bangladesh includes shooting according to selected package.
- Paid advertising/media buying not included.
- Do not create new pricing values or a new methodology.

## SEO

- Title: Personal Branding Services | ProfGy
- Description: Explore ProfGy's personal branding services, including brand strategy, content planning, scriptwriting, video production, editing, distribution, and optimization.

## Validation

- pnpm.cmd run lint
- pnpm.cmd exec tsc --noEmit
- pnpm.cmd run build
- Verify /services, nav/footer once, links/anchors, responsive behavior, and accurate BD/International wording.

# Part 18 � Authority Engine / Process Page

## Objective

- Build a dedicated Process page at /process presenting The ProfGy Authority Engine.
- Explain the seven-stage methodology in depth without renaming or adding frameworks.
- Reuse existing site layout/components; do not rebuild homepage/About/Services.

## Route and Architecture

- Route: src/app/(site)/process/page.tsx (site route group reuses Navbar/Footer).
- Components: src/components/process/.
- Typed stage/workflow content kept in process components/data.

## Navigation

- Main nav Process points to /process.
- Footer/About/Services process references point to /process.
- Homepage process section remains unchanged.

## Page Structure

1. Process Hero (THE PROF GY AUTHORITY ENGINE) with CTAs to #methodology and /services.
2. Methodology Overview (OUR SIGNATURE FRAMEWORK) with 7 connected stages.
3. Seven detailed stage sections (Discover, Position, Strategize, Create, Distribute, Engage, Optimize).
4. Continuous Improvement Cycle (BUILT TO EVOLVE) feedback loop: Create ? Distribute ? Engage ? Optimize ? Strategize.
5. Collaboration & Delivery (WORKING TOGETHER) with ProfGy/client responsibilities.
6. What the Process Looks Like Monthly (5-step conceptual rhythm).
7. Closing CTA (Start Your Brand Journey / Explore Our Services).

## Content / Constraints

- No guaranteed views/followers/leads/revenue/outcomes or fixed turnaround promises.
- Stage 4: Bangladesh includes shooting per selected package; International clients provide raw footage and receive remote recording guidance/production direction.
- No claim that every platform/publishing activity is included in every package.
- No claim that ProfGy guarantees or personally manages every audience interaction.
- Exact responsibilities/scheduling depend on selected package and market.

## SEO

- Title: How We Work | The ProfGy Authority Engine
- Description: Explore the ProfGy Authority Engine, a seven-stage personal branding process covering discovery, positioning, strategy, content creation, distribution, engagement, and optimization.

## Validation

- pnpm.cmd run lint
- pnpm.cmd exec tsc --noEmit
- pnpm.cmd run build
- Verify /process, links/anchors, stage order, BD/International wording, responsive behavior, and console.

# Part 19 � Work / Portfolio Page

## Objective

- Build a premium /work page that communicates ProfGy's creative capabilities without presenting unfinished work as completed case studies.
- Reuse existing site layout, design system, and component conventions.
- Keep the page complete and intentional with no published case studies.

## Route and Architecture

- Route: src/app/(site)/work/page.tsx (site route group reuses Navbar/Footer).
- Components: src/components/work/.
- Reuse existing portfolio type/data structure (src/config/portfolio.ts) for future-ready case studies.

## Navigation

- Main nav Work points to /work.
- Footer Work points to /work.
- Inquiry CTAs use existing destination /#final-cta (no contact route invented).

## Page Structure

1. Work Hero (OUR WORK) with capability and project CTAs.
2. Featured Capabilities (5 categories).
3. Creative Showcase (illustrative capability demonstrations, not client projects).
4. Our Creative Approach (links to /process).
5. Case Studies future-ready section (approved-only rendering; premium empty state when none).
6. Collaboration Section (links to /services and /#final-cta).
7. Final CTA (homepage CTA language, existing inquiry destination).

## Content / Constraints

- No unfinished work presented as completed case study.
- No fake client names/logos/industries/projects/testimonials/metrics/results.
- No stock photos as client work; no confidential material.
- Showcase uses abstract/CSS visual compositions labeled as creative directions/formats.
- Case study data structure remains typed; no fictional entries.

## SEO

- Title: Our Work & Creative Capabilities | ProfGy
- Description: Explore ProfGy's personal branding capabilities, including brand strategy, content planning, storytelling, video editing, and multi-platform distribution.

## Validation

- pnpm.cmd run lint
- pnpm.cmd exec tsc --noEmit
- pnpm.cmd run build
- Verify /work, nav links, CTA destinations, responsive behavior, reduced-motion handling, and no fabricated claims.

# Part 20 � Contact / Project Inquiry Page

## Objective

- Build a premium /contact project inquiry page with a real, usable frontend form.
- Collect qualified inquiry details and explain next steps after outreach.
- No fake submission success and no invented contact channels/credentials.

## Route and Architecture

- Route: src/app/(site)/contact/page.tsx (reuses Navbar/Footer).
- Components: src/components/contact/.
- Form logic/types/service: src/lib/contact/.

## Submission Reality

- Repository inspected: no existing API route, backend, DB, email service, or form endpoint.
- submitProjectInquiry() abstraction created; returns explicit not-configured delivery result.
- UI shows loading/error states honestly; preserves entered values; no fake success.

## Page Structure

1. Contact Hero (LET'S WORK TOGETHER) with anchor to inquiry form.
2. Contact Information (only verified channels; none configured -> form-directed message only).
3. Project Inquiry Form (sections A-G, validation, consent, loading/error states).
4. What Happens Next (Review / Connect / Plan).
5. Reassurance (Not Sure Where to Start?) with /process and /services CTAs.
6. Final CTA anchored to inquiry form.

## Navigation / CTA Updates

- Footer Contact points to /contact.
- Inquiry-intent CTAs updated to /contact where appropriate (nav primary CTA, pricing package CTAs, contact-oriented section/page CTAs).

## Validation

- pnpm.cmd run lint
- pnpm.cmd exec tsc --noEmit
- pnpm.cmd run build
- Manual checks for required/invalid-email/optional/consent/loading/error/no-fake-success/value-preservation/responsive.
