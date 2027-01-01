# Scaffold verification

## Current verified public checkpoint

The smooth-navigation, About-presentation, and draft-isolation checkpoint is ready
for the user's manual commit, not deployment. See HANDOFF.md for current authority.
All sections below "Historical structural baseline" predate this checkpoint.

### Gates

- Clean `corepack yarn build` and `corepack yarn exec next export`: passed.
- `corepack yarn lint` and `corepack yarn typecheck`: passed.
- `DRAFT_ARTIFACT_ROOTS=.next/static,out corepack yarn test`: 26 passed, no failures
  or skips. Includes five draft-isolation/archive/artifact tests, two presentation
  tests, ten scroll-rail effect tests, and nine HTTP integration groups.
- `git diff --check`: passed.
- Independent read-only review: passed without blocking security/logic findings.
  Suggested intermediate-frame assertions and documentation corrections applied.
- Limited source scan: 35 application TS/TSX/CSS files, no credential-assignment,
  unsafe HTML, eval, or shell:true pattern matches. This is not a security audit.

Build warnings are retained rather than suppressed: outdated Browserslist data
and deprecated `next export` on the intentionally unchanged Next.js 13.3 baseline.
The production build reports homepage first-load JS of 80.5 kB; this is a build
report, not measured transfer size or a real-user performance score.

### Browser and HTTP verification

- Native Chromium: actual text and rail clicks produced smooth intermediate
  positions with correct selection; reduced motion reached About without animated
  intermediate positions and computed `scroll-behavior: auto`.
- Initial hashes, back/forward, same-hash reselection, manual wheel release,
  clamped About/Contact, resizing, and settled clicks without scroll passed.
  About and Contact share scrollY 1518 at 1440 x 1600 but select independently.
  Wheel input releases explicit rail intent; native animation cancellation is
  browser-controlled and was not added as custom behavior.
- Twenty route/viewport combinations: `/`, `/work`, `/projects`, `/contact`, and
  `/components` 404 at 360, 390, 768, 1440px. No horizontal overflow, duplicate IDs,
  or captured runtime/console errors; one h1 each. About/Work screenshots inspected.
- About lead/body font sizes: 18/17px at mobile/tablet widths, 20/17px at desktop.
  Six approved paragraphs, two highlights, and album-title italics are preserved.
- Actual Tab/Enter navigation and visible first-focus skip link passed. Inner
  `/work` -> homepage About -> back/forward preserved document identity and
  correctly unmounted/remounted one rail. No captured errors on that lifecycle.
- JavaScript-disabled reading: six About paragraphs, five Work rows, three intro
  anchors, headline opacity 1; no hydration occurred.
- Twelve independent draft-route HTTP checks passed: `/components`, all five role
  URLs, and their six page-data endpoints return 404. HTML 404s include a useful
  message and home link. Integration tests also cover unknown/nested/retired URLs.
- Static output contains only index, contact, 404, projects, and work HTML; no
  role/review HTML or page data. Public JS/HTML/JSON/maps exclude archived narrative
  and review copy. All twelve archive hashes passed, preserving five draft roles
  and eleven paired contributions/impacts. No dead Work links remain.

Temporary evidence: `~/.hermes/cache/scratch/portfolio-final-qa/` contains measured
JSON and screenshots. It can expire; the durable findings are recorded here and
in HANDOFF.md. Local Chromium checks do not establish Safari/Firefox, real-device,
full accessibility, deployed-host routing, security, or external-link correctness.
Original public media is unchanged and copied into export; review it before any
release. No staging, commit, push, deploy, or Hermes runtime repair was performed.
Final baseline comparison found only the five documentation updates and one test
assertion changed during verification. Existing application/archive/media hashes
and working-tree membership were preserved; the index is empty. The owned QA
server was stopped and its port verified closed.

## Historical structural baseline

The following results and route exposure describe earlier iterations only. Any
claims that review/detail pages are accessible or About styling is pending are
superseded by the verified checkpoint above.

## Current structural baseline

The approved structural/style baseline is complete. The homepage opening and About
story are now approved; role narratives remain draft.
See [the handoff](HANDOFF.md) for current scope and the next content session.
The earlier baseline below and [Design pass 02](design-pass-02.md) are historical.

Latest approved-About follow-up: lint, typecheck, build, all 16 tests (nine HTTP
groups and seven effect tests), export, and whitespace checks passed. A new exact-copy
test verifies all six approved paragraphs on the homepage and component review,
including the album-title emphasis and removal of the obsolete draft/interests text.
Browser checks passed eight combinations across those two routes at 360, 390, 768,
and 1440px widths, with no horizontal overflow or captured runtime errors. Mobile
and desktop screenshots were visually inspected. New About display styling is
still pending; the approved text is currently rendered in the existing paragraph style.

The structural-completion checks below predate the subsequent copy updates:

- `corepack yarn lint`: passed without warnings/errors.
- `corepack yarn typecheck`: passed.
- `corepack yarn build`: passed.
- `corepack yarn test`: 15 passing tests: eight HTTP integration groups and seven
  scroll-rail effect regressions. The effect harness executes the real component
  using the existing TypeScript compiler, mocked hook/browser boundaries, and
  deterministic geometry; it does not emulate browser navigation itself.
- `corepack yarn exec next export`: passed with the retained Next.js 13.3 export
  deprecation warning. All five generated role HTML files and custom `out/404.html`
  were read and checked for their expected draft/pairing and 404 content.
- `git diff --check`: passed.

The short-page bug was reproduced before the fix: at 1440 x 1000, introductory
About scrolled to 1523 with a 2523px document but incorrectly selected Contact.
The persistent regression failed with `contact !== about` before the fix.
A second failing regression caught clicking the same hash after manual scrolling.
Both pass after the narrowly scoped selection-state fix in `ScrollRail.tsx`.
No layout/CSS or narrative changes were needed.

Final browser checks against the rebuilt production server:

- About selects About; About <-> Contact can switch at identical scrollY 1523.
- Fresh initial loads of #work, #about, and #contact select the correct destination.
- Manual scrolling and actual wheel input release the explicit selection; returning
  to the bottom selects Contact even with a stale #about URL. Clicking About again
  reselects it even when the hash and physical scroll position do not change.
- Browser back/forward, viewport resizing, and client-side role-detail -> homepage
  About navigation update correctly. The rail unmounts on the role route.
- 32 unique route/viewport combinations passed: homepage, component workspace,
  work index, and all five roles at 360, 390, 768, and 1440px widths. No horizontal
  overflow, duplicate IDs, captured runtime/console errors, or footer; one h1 each.

Browser evidence is temporary scratch data under `portfolio-structure-qa`:
`scroll-rail-final.json` (19 observations) and `responsive-final.json` (32 combinations).
Earlier layout screenshots are retained there. This is targeted Chromium QA, not
a cross-browser, accessibility, security, or deployment audit. No commit or deployment
was performed; release caveats below still apply.

## Historical initial scaffold baseline

## Automated checks

Verified against the directly rebuilt site, not a parallel preview.

- `corepack yarn lint`: passed, no ESLint warnings or errors.
- `corepack yarn typecheck`: passed.
- `corepack yarn build`: passed.
- `corepack yarn test`: all five integration test groups passed against a
  self-managed production server.
- `git diff --check`: passed for tracked changes.

Tests cover homepage sections and draft metadata, component-review anchors,
exact generated work routes, outline disclosure, clean document titles, useful
404s for invalid/nested/retired paths, the work index, and semantic contact links.
The test suite was observed failing before each main behavior was implemented.
A document-title regression was reproduced with a failing assertion and fixed
across all affected pages.

## Browser checks

Tested the production build at 360px, 390px, 768px, and 1440px widths for each of:

- `/`
- `/components`
- `/projects/application-engineering`

All 12 route/viewport combinations had matching viewport/document widths,
exactly one h1, no duplicate IDs, no captured console/runtime errors, and no
GSAP marker elements. This is targeted QA, not a full cross-browser audit.

Additional checks:
- First Tab target is the visible-on-focus skip link, with a solid focus outline.
- Client-side work-detail navigation updates the path and title without captured errors.
- The homepage remains readable with JavaScript disabled; headline opacity is 1,
  work content is present, and all three contact links remain in the HTML.
- Component-review anchor navigation reaches the intended sample.
- Desktop homepage, desktop component workspace, desktop outline, and mobile
  homepage screenshots were visually inspected.

Screenshot and metric evidence is stored outside the repository in the local
scratch directory under `portfolio-rebuild-qa`. Scratch evidence is temporary.

## Text contrast

Ratios calculated from the actual CSS token values:

| Text / background | Ratio |
| --- | --- |
| Primary text / background | 16.15:1 |
| Secondary text / background | 8.45:1 |
| Accent text / background | 7.75:1 |
| Secondary text / surface | 7.83:1 |
| Primary action text / accent | 7.75:1 |

These pairs exceed 4.5:1. This does not establish complete WCAG compliance.

## Performance baseline

The production build reports homepage first-load JS of 79.4 kB, compared with
130 kB for the original site under the same build-reporting approach. No formal
Lighthouse, real-user performance, or accessibility score is claimed.

## Design self-review

Anti-template diagnostic: 1/10, for provisional system typography. It is retained
as an explicit network-independent scaffold choice, pending font review. No
compositional flags: the site is a reading/decision surface, left-aligned and
prioritized rather than a generic feature-card grid. Blue-violet is user-selected,
not an arbitrary palette default. No bloom, decorative code, gradients, or glass.

## Remaining release work

Final copy, actual approved case studies, dependency security/support review,
legacy media decisions, component-workspace gating/removal, release metadata,
and deployment approval remain outstanding. The final build passed without
warnings in its output; an earlier cold build reported inherited outdated
Browserslist data, which has not been refreshed in this change.

The original public media remains in the repository but is not used by the new
UI. The private CV file was not copied. No commit, push, or deployment occurred.
