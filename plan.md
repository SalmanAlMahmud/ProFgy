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

