# Portfolio rebuild plan

Status: scaffold implementation authorized; production release is not authorized.

## Updated implementation scope

The user requested a direct wipe and rebuild, not a parallel preview. The new
site replaces the root routes and legacy UI. Content stays separate from rendering.
The /components route is a live review workspace for individual components.
Initial copy and work outlines remain drafts, with site-wide noindex metadata.
The earlier staged-prototype and incremental-retention suggestions below are
historical planning context; this scope supersedes them. Hosting changes, dependency
modernization, public content approval, and deployment remain separate release work.

## 1. Goal and constraints

Reposition the portfolio around senior software development, backend engineering,
full-stack architecture, and production delivery. Retain frontend craft as a
supporting strength rather than the main spectacle.

The primary reader is a technical hiring manager, engineering lead, or collaborator.
They should quickly understand the engineer's focus, find credible evidence, and
have an obvious way to make contact or access an approved CV.

The supplied CV and professional brief are evidence inputs, not publish-ready copy.
All earlier headline suggestions, case-study titles, and descriptions are drafts.
The user retains approval over specific wording and professional claims.

Constraints:
- Clean, restrained, developer-oriented; not a terminal simulation or dashboard.
- Dark cool charcoal, blue undertones, crisp blue-violet accents.
- No bloom, glow, particles, decorative graphics, typing effects, or scroll theater.
- No private metrics, proprietary architecture, internal screenshots, or fabricated diagrams.
- Distinguish professional delivery, personal projects, and active learning.
- Do not publish the supplied CV file without a separately approved public version.
- No backend service, CMS, paid service, analytics, or contact form by default.
- No commit, push, or deployment without explicit authorization.

## 2. Proposed scope and information architecture

Primary surface: Decide / Learn. The site helps a reader understand capability and
inspect evidence; it is not an operational console despite its developer aesthetic.

Homepage, in order:
1. Introduction: title, short positioning statement, selected-work and contact links.
2. Selected engineering work: a short prioritized list of approved examples.
3. Experience: concise career progression, emphasizing recent production ownership.
4. Currently exploring: truthful learning interests with links only when material exists.
5. Contact: semantic email/social links and optional approved public CV.

Work detail template:
- Context and problem, described at a safe level.
- Role, ownership, collaborators, and scope boundaries.
- Constraints and alternatives considered.
- Decisions and their trade-offs.
- Outcomes supported by approved evidence; qualitative outcomes are valid.
- Stack in context, not a decorative skill inventory.
- Public links, diagrams, or screenshots only when suitable and approved.

Route strategy, to finalize after content inventory:
- Prefer retaining /projects and /projects/<slug> to reduce migration risk.
- Homepage anchor navigation for experience and contact.
- Keep /contact functional or redirect it to the homepage contact section.
- Map every existing project route to retained content, an appropriate redirect,
  or an intentional 404. Do not silently send unrelated pages to the homepage.
- Unknown slugs return HTTP 404, not empty content or substring-matched projects.
- No empty blog, notes section, or standalone skills page in the first release.

## 3. Phase A: content inventory and editorial decisions

Tasks:
- Compare the existing portfolio with the supplied CV and new positioning brief.
- Create a small content inventory: candidate, evidence source, user contribution,
  public-disclosure status, narrative angle, and keep/archive decision.
- Shortlist recent enterprise work plus a small amount of earlier work showing breadth.
- Treat backend ownership, data engineering, and delivery modernization as possible
  narrative angles, not automatically as separate projects.
- Mark wording as draft, ready for review, or approved. Mark disclosure separately
  as unreviewed, approved for public use, or excluded.
- Resolve outdated dates, titles, and old project descriptions with the user.
- Leave unavailable details out; never manufacture outcomes to complete a template.

Deliverables:
- Content inventory and proposed sitemap.
- Draft homepage copy and one representative case study.
- Explicit list of material that must not be published.

Review gate A:
The user approves positioning, section order, candidate work, and disclosure scope.
Fine-grained wording can remain draft while the visual structure is explored.

## 4. Phase B: visual direction and responsive prototype

Tasks:
- Create one focused homepage prototype and one representative work-detail page,
  outside the production route replacement until the direction is approved.
- Use actual draft content rather than lorem ipsum or invented engineering claims.
- Explore limited typographic/compositional alternatives if needed; do not create
  multiple full websites merely to compare accent colors.
- Establish a small token system for colors, typography, spacing, borders, and focus.
- Use readable sans-serif prose; monospace only for technical metadata and small labels.
- Use a left-aligned editorial hierarchy, generous but purposeful spacing, and subtle
  dividers. Avoid an equal-weight card grid for every section.
- Keep blue-violet as a deliberate interaction accent, not a glossy background gradient.
- Keep content visible without JavaScript or animation. Hover is never the only control.
- Test mobile layout and long real headings before approving desktop composition.

Deliverables:
- Browser-reviewable responsive prototype and screenshots.
- Approved visual direction, then a concise DESIGN.md/token specification.

Review gate B:
The user approves composition, color posture, typography, and mobile behavior.
Copy remains editable independently of the visual system.

## 5. Phase C: implementation foundation

Proposed approach:
- Rebuild the presentation within this repository; preserve React/TypeScript familiarity.
- Keep the existing Pages Router unless a concrete requirement justifies migration.
- Do not couple the redesign to an unapproved framework or router rewrite.
- Before selecting dependency versions, verify current official security/support guidance,
  runtime compatibility, lint tooling, and deployment-host requirements. The currently
  pinned Next.js 13.3.0 is not the intended unquestioned launch baseline.
- Record version/router/hosting decisions and their rationale before upgrades.
- Prefer static generation for public portfolio content, subject to confirmed host support.
  Do not assume a static export is compatible with existing image handling or hosting.
- Retain the existing deployment provider unless a verified limitation requires a change.

Content architecture:
- Separate structured content, rendering components, and design tokens.
- Start with typed local TypeScript content modules; do not introduce a CMS or MDX
  pipeline unless editing requirements demonstrate a need.
- Separate profile, experience, selected work, and exploration content rather than
  injecting a single global content object into every page.
- Include stable slugs, explicit featured ordering, and appropriate metadata.
- Draft or unapproved work must be excluded from production output, not merely hidden
  from navigation. Private working material stays out of shipped modules and public assets.
- Add a short editing guide: update a role, add a project, change ordering, update links.

Proposed file responsibilities (not existing files or final naming):
- src/content/: approved structured content and content types.
- src/components/: small layout and presentation components driven by explicit props.
- src/pages/: route composition, exact slug handling, and metadata.
- src/styles/: tokens and shared styling conventions.
- docs/: decisions, content review notes, and maintenance guide; no confidential source data.

Foundation tasks:
- Introduce the approved design tokens and semantic layout primitives.
- Replace global prop injection and oversized page-specific markup incrementally.
- Add tests around content validation and routing before replacing those paths.
- Remove GSAP and obsolete assets/components only after confirming no retained usage.
- Use normal document scrolling and native links; avoid custom interaction machinery.
- Keep changes reviewable; no commits or branch changes are implied by this plan.

## 6. Phase D: build the complete site

Recommended vertical-slice order:
1. Layout, navigation, footer/contact links, and homepage introduction.
2. Selected-work list plus one complete approved detail page and exact 404 behavior.
3. Experience and exploration sections.
4. Remaining approved work and old-URL mapping.
5. Per-page titles/descriptions, approved social preview, favicon/manifest, sitemap,
   robots handling, and approved public CV link if supplied.
6. Asset/font cleanup and media optimization where actual retained content needs it.

Keep the portfolio content-driven. No fake code samples, made-up system diagrams,
unsupported availability badges, or decorative statistics.

## 7. Phase E: verification and release readiness

Automated checks:
- Lint, typecheck, tests, and production build pass on the chosen dependency baseline.
- Required content fields, stable unique slugs, featured references, local assets,
  and public links are validated.
- Approved project slugs render the intended content; unknown and substring-lookalike
  slugs return 404. Retired URLs follow the explicit migration map.
- Unapproved draft work and private content are absent from generated HTML, JSON,
  client bundles, and public output, not just absent from the homepage.
- Basic browser smoke tests cover homepage, work detail, navigation, contact, and 404.
- Add CI checks using the verified package manager and supported runtime. If dependency
  updates replace next lint, update the scripts and documentation accordingly.

Manual/browser checks:
- Test 360px, 390px, 768px, 1280px, and wide desktop layouts, plus 200% zoom.
- No clipped headings or unintended horizontal page overflow.
- Logical keyboard order, visible focus, semantic links, skip navigation, useful
  headings/landmarks, meaningful image alternatives, and usable touch targets.
- Verify WCAG AA text contrast in the chosen palette; do not claim full compliance
  from an automated score alone.
- Essential content works without JS; nonessential motion respects reduced motion.
- No GSAP markers, route-change animation leaks, or unexplained console errors.
- Profile the production build and key media; compare first-load JS to the measured
  existing homepage baseline of 130 kB using a comparable reporting method.
- Check font loading and layout shift. Performance targets follow a measured prototype,
  not an invented Lighthouse score.
- Review every public claim, employer reference, asset, and CV link before release.

Release gate:
- User signs off final public wording and disclosure safety.
- User signs off the working responsive site and any accepted limitations.
- Hosting settings, redirects, preview indexing behavior, and rollback path verified.
- Deployment is a separate explicitly authorized action; the existing live site remains
  unchanged until that point. No new paid infrastructure is required by this plan.

## 8. Acceptance criteria

The rebuild is ready for release review when:
- Its introduction and selected work support the approved senior engineering identity.
- Every published professional claim and case study has user approval.
- Updating experience or adding work does not require editing layout components.
- Mobile, keyboard, unknown-route, and no-JS paths work correctly.
- Required lint/type/test/build checks pass with no unexplained warnings.
- Removed code/media has no retained references; obsolete public material is not shipped.
- Documentation explains local development, content editing, verification, and release.
- No confidential CV material or invented systems/metrics have entered the site.

## 9. Decisions deliberately left open

- Exact headline, personal voice, role wording, and final public copy.
- Which recent work can be described publicly and whether employer naming is acceptable.
- Whether existing projects are retained, summarized, or retired.
- Whether a downloadable public CV is wanted and which redacted version is approved.
- Final typefaces and token values after prototype review.
- Framework/runtime versions and hosting details after official guidance and repo discovery.

Immediate next work after plan review:
Prepare the content inventory, draft homepage outline, and one safe representative
case-study outline. Then prototype the approved structure before replacing production pages.
