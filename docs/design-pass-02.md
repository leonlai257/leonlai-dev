# Design pass 02: personal / editorial

Status: implemented for local review, not final visual or copy approval.

## Changes

- Preserved the approved charcoal/blue-violet palette and existing sans-serif body font.
- Replaced the homepage's top header/status bar and capability side panel with a
  centered personal opening. Draft notices now sit quietly in the footer.
- Added an editorial display-serif token and an italic accent to the existing
  provisional message. No remote fonts, graphics, glow, or animation library.
- Added small text navigation below the introduction: Work, About, Exploring, Contact.
- Added a faint desktop section rail at viewport widths of 1280px and above. It is
  hidden at the introduction, follows the current reading section, and uses native
  clickable anchors. Hovering or focusing reveals the remaining section labels.
- Removed repetitive section/row numbers and boxed technology tags. Kept work content
  left-aligned below the centered opening to avoid centering the entire site.
- Updated typography specimens and the actual intro in the component-review workspace.

The display name is a neutral placeholder. No real name, alias, new biography,
professional claim, or case-study detail has been selected or approved in this pass.
About currently points to the existing experience section.

## Editing map

- `src/content/portfolio.ts`: display name, greeting, draft message, role, and shared navigation.
- `src/styles/tokens.css`: display font and width; existing color/body-font tokens unchanged.
- `src/components/portfolio/Intro.tsx`: personal opening.
- `src/components/portfolio/SectionTabs.tsx`: native introductory navigation.
- `src/components/portfolio/ScrollRail.tsx`: reading-position state and cleanup.
- CSS Modules beside the components: local visual adjustments.

## Verification

- Lint: passed without ESLint warnings or errors.
- TypeScript: passed.
- Production build: passed; homepage first-load JS is 80.2 kB.
- HTTP integration tests: all six groups passed. The new opening/navigation test
  was observed failing against the previous build before implementation.
- Static export: passed, refreshing the existing `out/` migration artifact.
- Tracked diff whitespace check: passed.

Browser checks covered the homepage, component review, and representative project
outline at 360px, 390px, 768px, 1280px, and 1440px widths: all 15 combinations had
no horizontal overflow, one h1, no duplicate IDs, and no captured runtime errors.
Desktop and mobile opening screenshots were visually inspected.

At 1280px, every rail link was clicked and its active section verified. The rail
ended at 144px while content began at 160px, leaving separation from the text.
The rail appears after the intro, tracks Work/About/Exploring/Contact, and hides
again at the top. It remains display:none on mobile even after scrolling.

Keyboard checks verified visible focus for Skip to content followed by the four
introductory links. With page JavaScript disabled, the introduction remained
visible and its About anchor navigated to the experience section.

Temporary screenshots and structured browser evidence are in the local scratch
folder `portfolio-personal-pass`, outside the repository.

## Limits and remaining decisions

The title font and centered composition are a trial, not assumed final approval.
The display name, main message, professional copy, and case studies remain editable
independently of layout. Component-level fine tuning and release hardening remain open.

The inherited Browserslist warning and deprecated `next export` warning remain;
framework modernization is still separate release work. No dependency upgrade,
Cloudflare configuration change, commit, push, or deployment occurred in this pass.
