# Portfolio editing guide

## Current structure

The root site is the direct rebuild. Its structure is:

Introduction -> Work -> About -> Contact.

The approved baseline is a centered personal opening, editorial serif titles,
unchanged charcoal/blue-violet palette, readable sans-serif prose, and selective
monospace details. Introductory text links and the faint desktop rail both use
Work / About / Contact. There is no global footer or standalone Exploring section.

The rail appears after the intro on viewports at least 1280px wide. It follows the
current section and uses native anchors. It is hidden on smaller screens. Primary
navigation and essential content work without JavaScript. Native scrolling is
smooth, with an automatic reduced-motion override. The rail preserves explicit
destination intent during the transition and releases it on manual input.

## Content files

### src/content/portfolio.ts

Edit identity, greeting, headline, introduction, navigation, section headings,
About paragraphs, album-title emphasis, and contact links here.
The homepage headline/introduction and six-paragraph About story are approved;
preserve their wording unless the user requests an edit. The fun-fact opening and
current backend/infrastructure/ownership direction are intentional. Other role
narratives remain archived drafts. About presentation is implemented separately in
`src/content/about-presentation.ts` and `About.module.css`: a larger opening,
monospace fun-fact label, paragraph spacing, and two selective highlights.

### src/content/experience.ts

Each CV-aligned role contains:
- `slug`: stable URL-safe route identifier.
- `employer`, `title`, `period`: CV metadata; preserve exact wording and overlapping dates.

These are the only public fields. The homepage and indexes render noninteractive
rows with no detail links, arrows, hover affordances, descriptions, or tag lists.
Do not alter CV metadata just to make a test pass.

### Archived detail and review source

`docs/drafts/public-checkpoint/` preserves twelve source snapshots, five complete
draft roles, and eleven contribution/impact pairs. Its manifest records SHA-256
hashes; `RESTORE.md` describes selective restoration after copy approval. Never
overwrite the live portfolio module wholesale from a snapshot or import the archive
into the application. The university draft remains pending source material.

`WorkDetail` and `ContributionPair` remain reusable but unrouted. Their labels live
in `src/content/role-detail.ts`. The former component-review content module exists
only in the archive. Do not fabricate responsibilities, metrics, or internal diagrams.

## Component map

| Area | Component | Styling |
| --- | --- | --- |
| Shared shell / inner navigation | `SiteLayout.tsx` | `SiteLayout.module.css` |
| Personal opening | `Intro.tsx` | `sections.module.css` |
| Introductory navigation | `SectionTabs.tsx` | `SectionTabs.module.css` |
| Desktop reading rail | `ScrollRail.tsx` | `ScrollRail.module.css` |
| CV-style work index | `WorkList.tsx` | `WorkList.module.css` |
| Role-detail header / template | `WorkDetail.tsx` | `WorkDetail.module.css` |
| Contribution / impact pair | `ContributionPair.tsx` | `ContributionPair.module.css` |
| Personal bio / interests | `About.tsx` | `About.module.css` |
| Contact | `Contact.tsx` | shared actions in `sections.module.css` |
| Section / link / tag primitives | `ui.tsx` | `ui.module.css` |

Components live in `src/components/portfolio/`. Shared tokens live in
`src/styles/tokens.css`; the minimal reset/focus rules live in `src/styles/globals.css`.

The retained, unrouted contribution pairs are side by side on wider layouts. On narrow screens, each
contribution is followed immediately by its impact. Nothing requires a hover,
toggle, animation, or image to understand the work.

## Public routes and draft gates

- `/`: complete composition.
- `/work`, `/projects`: CV-only summary indexes.
- `/contact`: direct contact page.
- `/components` and every `/work/<slug>`: useful HTTP 404, not review surfaces.

The role route has no static paths, `fallback: false`, and unconditional `notFound`.
The component route also returns unconditional `notFound`. Neither exports HTML
or page data. Do not reopen these routes without explicit copy approval.

`/work` is the canonical work index. `/projects` remains a compatibility index
showing the same list. Previous project-detail and prototype-outline URLs return
useful HTTP 404s; unrelated retired pages are not silently redirected.

## Verification and release limits

Use the README commands for lint, typecheck, build, tests, and static export.
The HTTP suite starts a loopback production server unless SITE_BASE_URL is set.
After wording edits, check long lines, mobile wrapping, navigation, keyboard focus,
heading/ID integrity, and no-JavaScript reading. Copy edits can affect layout without
requiring a new design direction.

Noindex is not privacy protection. Content modules can reach client bundles, and
original files in `public/` remain accessible. The private CV was not copied into
the repo. Original public media remains unused by the rebuilt UI and needs a
retention review before release.

Content approval, dependency modernization, public metadata, media cleanup,
any draft restoration, and deployment remain separate release work.
See HANDOFF.md for the next session's starting point.
