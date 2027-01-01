# Resume checkpoint: verified public portfolio, ready for manual commit

## Current authority

The three finishing changes are implemented and verified: native smooth section
navigation, About presentation, and isolation of unapproved role/review drafts.
This checkpoint supersedes ALL historical notes below, including the earlier
incomplete checkpoint. Do not expose archived routes based on historical guidance.

The existing uncommitted rebuild is intentional and preserved on `develop`.
No staging, commit, push, deployment, dependency upgrade, or Hermes runtime repair
was performed. The user makes the commit manually. Do not reset or stash this work.

## Verified results

- Clean production build and static export passed after checking generated paths
  were ignored, repository-local, and not symlinks. `.next/BUILD_ID` and
  `out/index.html` exist. No application source changed after that build.
- `corepack yarn lint`: passed, no ESLint warnings/errors.
- `corepack yarn typecheck`: passed.
- `corepack yarn build`: passed; inherited outdated Browserslist warning remains.
- `corepack yarn exec next export`: passed; inherited deprecation warning remains.
- `DRAFT_ARTIFACT_ROOTS=.next/static,out corepack yarn test`: 26 passed, zero failed,
  zero skipped, including the final strengthened intermediate-frame assertion.
- `git diff --check`: passed.
- Fresh independent read-only review: passed, no blocking correctness or security
  findings. Both suggestions were addressed: assert selection at every intermediate
  test frame and replace obsolete documentation describing exposed draft routes.

Native Chromium QA measured changing scroll positions after actual text/rail
clicks, not merely final hashes. Text Work, rail Contact, and rail About transitions
had 31, 35, and 20 distinct scroll positions respectively. Initial About navigation
was separately captured with 42 distinct positions. Destination selection held
through transitions; history, initial hashes, same-hash reselection, wheel release
of selection intent, viewport resize, and clicks without movement were checked.
At 1440 x 1600, About and Contact share scrollY 1518 but remain independently
selectable. Reduced motion computed `scroll-behavior: auto` and reached About
without intermediate positions. Native Chromium may continue its animation after
wheel input; the verified requirement is release of rail intent to geometry, not
custom cancellation of the browser's animation.

Twenty route/viewport combinations passed: `/`, `/work`, `/projects`, `/contact`,
and the useful `/components` 404 at widths 360, 390, 768, and 1440. No horizontal
overflow, duplicate IDs, or captured runtime/console errors; one h1 per page.
About/Work screenshots were captured and visually inspected. About lead/body sizes
were 18/17px at mobile/tablet widths and 20/17px on desktop. The approved six
paragraphs, two restrained highlights, and album italics remain intact.

Actual Tab/Enter navigation passed, including the outlined skip-link first focus.
Client-side `/work` -> `/#about` -> back -> forward preserved document identity,
unmounted the rail on the inner route, and remounted exactly one correctly selected
rail on return. With JavaScript disabled, all six About paragraphs, five Work rows,
three intro anchors, and a fully visible headline remained readable.

## Public checkpoint and preservation

- Homepage order remains Introduction -> Work -> About -> Contact. Approved words,
  styled line breaks, palette, layout, identity/greeting fields, and noindex remain.
- Public experience data contains only five exact CV headers in original order,
  preserving overlapping dates. Work rows are noninteractive, without dead links.
- `/work` and `/projects` remain summary indexes. All five `/work/<slug>` details
  and `/components` return useful HTTP 404. Their six page-data endpoints also
  return 404. Static output has only index, work, projects, contact, and 404 HTML;
  no role/review HTML or JSON is exported.
- Artifact exclusion scanned public JS/HTML/JSON/maps with no archived narratives
  or review copy found. Runtime import checks exclude the archive. Twelve snapshot
  SHA-256 hashes passed; five roles and eleven contribution/impact pairs survive.
- `WorkDetail`/`ContributionPair` remain reusable but unrouted. Restore selectively
  using `docs/drafts/public-checkpoint/RESTORE.md` only after copy approval; never
  overwrite the live portfolio module wholesale or import snapshots into the app.
- The final verification pass changed only README, this handoff, scaffold guide,
  scaffold verification, section structure, and one regression-test assertion.
  Application code, public media, and archive snapshots were not changed by it.
- Baseline file hashes confirmed only those six expected files changed; working-tree
  membership is unchanged, the index is empty, and HEAD remains `1c308d3` on `develop`.
  The owned loopback QA server was stopped and its port verified closed.

## Manual commit and remaining release caveats

Review the complete intentional rebuild, including deleted legacy files and the
untracked docs, content, components, routes, styles, tests, and Wrangler starter.
Do not stage only tracked changes and accidentally omit the new source/archive.
Keep generated `.next/`, `out/`, and local secrets untracked. No staging is done.

No further implementation work is required for this manual-commit checkpoint.
It is NOT production release approval: Next.js 13.3/React modernization and
dependency security/support review, original public-media retention, final public
metadata, any role-copy approval/restoration, and deployment remain separate work.
Noindex is not access control; repo archives are public if the repo is published.
QA is targeted local Chromium, not Safari/Firefox, physical-device, full WCAG,
security, deployed-host/static-routing, or external-contact-destination validation.

QA evidence is temporary local scratch under
`~/.hermes/cache/scratch/portfolio-final-qa/`: navigation, responsive,
keyboard-lifecycle, no-js, http-export, and static-scan JSON plus screenshots.
Scratch evidence can expire; this document records the durable results.

---

# Historical notes — superseded incomplete checkpoint

The following checkpoint is retained only as history. Its missing-build, pending
QA/review, and outstanding-task statements are superseded by the verified results
above. It must not be used as the current resume point.

## Current authority and stopping point

Read this checkpoint first. The material under "Historical notes" below describes
earlier builds and is NOT evidence that the latest changes are verified. Do not
follow its old instructions to expose role pages or the component workspace.

The user requested these three finishing changes, then a handover to a fresh
session because the existing conversation was near its configured context limit:

1. Smooth, transitional navigation scrolling rather than instant section jumps.
2. About readability: a larger fun-fact opening and selective tint/highlights.
3. Hide unfinished content, especially work-experience details, while preserving
   the wording/source in the repo. Prepare a checkpoint the user can commit.

All three have source changes on disk. FINAL INTEGRATED VERIFICATION IS INCOMPLETE.
The next task is to verify/fix this implementation and prepare the manual-commit
handoff, not to redesign the site or reopen approved copy.

The user's ambiguous "go back" was never acted on; they subsequently explicitly
said to continue from where we left off. No rollback was performed.
No staging, commit, push, or deployment has been performed or authorized for the
assistant. The user wants to make the commit themselves. Do not reset/stash the
large uncommitted rebuild, upgrade dependencies, or modify Hermes/session locks.

## Live state rechecked at handover

- Branch: develop. Many modified/deleted tracked files plus untracked src/content,
  portfolio components, routes, docs, and tests are intentional existing work.
- git diff --check: passed at handover.
- .next/ exists, but .next/BUILD_ID is absent. out/ and out/index.html are absent.
- The last combined generated-output cleanup/lint/typecheck/build/export/test call
  was interrupted. Its completion is unknown; there is no verified final build.
- The independent read-only reviewer was interrupted before returning a verdict.
  It did NOT approve this checkpoint; rerun a fresh review after verification.
- The turn-lease refresh problem was not diagnosed. No runtime repair was attempted.

## Approved content and visual boundaries

- Preserve the centered personal/editorial homepage, charcoal/blue-violet palette,
  serif display typography, sans-serif prose, and restrained monospace details.
  No glow, dashboard, extra graphics, footer, or separate Exploring section.
- Homepage order stays Introduction -> Work -> About -> Contact.
- Headline: "Always curious about how things work." It breaks after "Always curious";
  the second line retains the original blue-violet italic treatment.
- Introduction: "I build software and ask the important questions, even about the
  smallest things." It breaks after the comma; the continuation is tinted normal
  sans-serif. Preserve exact words and whitespace when rendering styled segments.
- All six About paragraphs in src/content/portfolio.ts are approved verbatim.
  Keep the original "Fun fact about me" opening, the career shift from earlier
  frontend/3D exploration to backend/databases/infrastructure and ownership,
  "through to delivery", and the italic Moon Safari album title. Do not extend or
  rewrite the story. Other role narratives remain unapproved.
- This is a personal profile with professional background, not just an online CV.
  Do not turn all personal interests into career/productivity claims.
- Preserve user-edited identity/greeting fields without quoting personal identity
  in assistant responses. Conversation is Cantonese; site/docs are English.
- Site-wide noindex remains. This checkpoint is not release/deployment approval.

## Latest implementation to inspect

### Smooth native navigation

- src/styles/globals.css: native scroll-behavior: smooth, with auto under
  prefers-reduced-motion: reduce. No animation dependency or prevented anchor default.
- src/components/portfolio/ScrollRail.tsx: keeps selected-anchor intent during
  intermediate smooth-scroll frames, settles at the native scroll-margin-adjusted
  clamped destination, and releases unfinished navigation on wheel/touch/pointer
  or scrolling-key input. Settled selection is not cleared by a click without motion.
- tests/scroll-rail.test.cjs: ten effect tests, including smooth intermediate frames,
  manual interruption, unchanged hashes, clamped short pages, resize, and cleanup.
  The new smooth/interruption/no-motion regressions were observed red before fixes.
  All ten passed in the last targeted run; this is NOT native browser verification.

### About presentation

- About.tsx / About.module.css: larger opening paragraph, tinted monospace fun-fact
  label, increased paragraph spacing, and selective current-focus/ownership emphasis.
- src/content/about-presentation.ts holds the presentation phrases separately from
  the frozen story. Album-title italics are retained and paragraph text stays intact.
- tests/presentation.test.cjs renders the real About component with existing React
  and TypeScript, and checks smooth/reduced-motion CSS. Both tests were seen red
  before implementation and passed in the last targeted run. Inspect actual layouts.

### Public checkpoint / draft isolation

- src/content/experience.ts now exports only the five exact CV headers (slug,
  employer, title, period); preserve order, dates, titles, and overlaps.
- WorkList.tsx / WorkList.module.css use noninteractive rows, without dead role
  links, arrows, or hover affordances. /work and /projects remain summary indexes.
- /work/[slug] has no static paths, fallback false, and unconditional notFound.
  /components also has unconditional notFound. Verify real HTTP404 and static output.
- Reusable WorkDetail/ContributionPair components remain unrouted. Detail labels
  moved to src/content/role-detail.ts, outside shared public portfolio content.
- docs/drafts/public-checkpoint/ preserves twelve source snapshots with a SHA-256
  manifest and RESTORE.md. It includes five complete draft roles and eleven paired
  contributions/impacts, plus review/detail source, metadata, labels, and styles.
  Restore selectively only after copy approval; never overwrite the live portfolio
  module wholesale from its snapshot. Do not import/copy this archive into public output.
- tests/draft-exposure.test.cjs checks CV-only data, route gates, runtime imports,
  archive integrity, and optional built-artifact exclusion. Its artifact check was
  observed catching an old draft-bearing bundle before generated output was cleaned.
- tests/site.test.cjs was updated for hidden routes, noninteractive CV rows, and the
  exact approved homepage/About text. It has NOT passed against a new integrated build.

## Remaining work, in order

1. Recheck git status and relevant source. Preserve the uncommitted rebuild and
   archived drafts. Inspect partial generated output before rerunning commands.
2. Regenerate clean .next/ and out/ output. If deleting generated directories,
   first verify they are ignored, inside this repo, and not symlinks. Never delete
   source, public media, archive snapshots, or user changes as cleanup.
3. Run the real gates (do not claim success from source checks alone):

       corepack yarn lint
       corepack yarn typecheck
       corepack yarn build
       corepack yarn exec next export
       DRAFT_ARTIFACT_ROOTS=.next/static,out corepack yarn test
       git diff --check

   Keep the artifact-root environment variable so the exposure gate does not skip.
   Parse actual test totals; do not reuse the historical 15/16-test counts below.
4. Start an owned loopback production server on a free port after building. Do not
   rely on or kill an existing user server; 3138 was previously occupied. Restart
   owned servers after rebuilds, and stop only those you started when finished.
5. Real-browser QA: sample scroll positions over time after actual nav clicks to
   prove a transition, not just the final hash. Cover rail/text nav, reduced motion,
   initial hashes, history, same-hash reselection, clamped destinations, and manual
   interruption. Native smooth scrolling changes event ordering; inspect selection.
6. Inspect About and Work at narrow/mobile/tablet/desktop widths, using actual
   screenshots and computed typography. Check exact text, no overflow/duplicate
   IDs/runtime errors, correct active rail, larger lead, and restrained highlights.
7. Verify /components and every /work/<slug> return useful HTTP404; no dead links
   remain. Check export has no role/review HTML or data, and public JS/HTML/JSON/maps
   contain none of the archived narratives/review copy. Rerun archive hash checks.
8. Complete a fresh independent code review. A limited automated scan previously
   found no credential/HTML-injection/eval/shell:true patterns in 27 changed source
   files, but that is not a review verdict or a security audit.
9. Update README.md, docs/scaffold-guide.md, docs/scaffold-verification.md, and
   docs/section-structure.md as needed: they still describe previously exposed
   role/review routes and/or pending visual work. Replace this checkpoint with actual
   final results and remaining caveats. Then report readiness for the user's commit.

## Existing caveats and evidence

- Next.js 13.3 / React baseline is intentionally retained. Earlier builds reported
  outdated Browserslist data and deprecated next export. Modernization is separate.
- Original public media remains unused by the UI but is copied by static export.
  It has not been deleted or approved for release. Repository-only archives are
  not confidential if the repository itself is published; hiding site routes does
  not make a public Git repository private.
- Earlier QA evidence is temporary local scratch data under portfolio-structure-qa
  in the configured scratch directory. It predates these latest finishing changes
  and is not evidence that the new presentation/navigation/public checkpoint passes.
- No new active implementation or reviewer subagent should be assumed to survive
  this handover; start a fresh reviewer when ready.

---

# Historical notes — superseded by the checkpoint above

The following records the preceding structural/copy iterations only. Its route
exposure, task lists, test totals, and completion claims are historical, not current.

# Session handoff: portfolio structural work

## Status

The structural conversion and approved style/layout baseline are complete for the
next content-focused session. The short-page scroll-rail bug is fixed and verified
against the production build. All 16 automated checks pass: nine HTTP integration
groups and seven scroll-rail effect regression tests.

This is structural sign-off, not release approval. The homepage headline,
introduction, and six-paragraph About story are approved. Role narratives and
remaining unreviewed copy stay draft.
The existing uncommitted rebuild is preserved. No commit, push, or deployment was
performed. No Hermes runtime state or session locks were modified; the earlier
turn-lease error remains outside this repository task.

## Approved direction

- Keep the current centered personal/editorial opening and its transition.
- Keep charcoal/blue-violet colors, serif display titles, sans-serif prose, and
  selective monospace details. No dashboard, glow, graphics, or scroll spectacle.
- Homepage: Introduction -> Work -> About -> Contact.
- Work matches the CV's employers, exact titles, dates, and order, including overlaps.
  No homepage job descriptions or skill tags; entire rows link to role details.
- Role details visually pair actual contribution with its corresponding impact.
- About uses the user's approved personal story with interests incorporated into
  the prose. Preserve the supplied origin story; do not invent or expand it.
- No separate Exploring/Always learning section; no global footer.
- Work documents and website content are English. Conversation may remain bilingual.
- The site is a personal profile with a professional background, not just an online
  CV. Curiosity can be worthwhile without a practical or career objective.
- Confirmed homepage headline: "Always curious about how things work."
- Confirmed homepage introduction: "I build software and ask the important questions,
  even about the smallest things."
- The six-paragraph About story is approved verbatim in src/content/portfolio.ts,
  including the original fun-fact wording, "through to delivery", and italic album
  title. Other conversation examples are source material, not approved copy.
- Other wording and public claims remain under user review.

## Implemented

- CV-aligned work index with all five supplied experience entries.
- /work and /work/<slug> static role routes, exact matching, fallback false.
- Slugs: royal-bank-of-canada, freelance, gusto-collective, aigniter-technology, cuhk.
- /projects is a compatibility index, rendering the same work list.
- Old project/prototype detail URLs intentionally return useful HTTP 404s.
- Reusable ContributionPair: paired columns on wider screens, work then impact on mobile.
- A dedicated About component and three-destination tabs/reading rail.
- Updated component workspace, including a live contribution/impact sample and full-role link.
- Obsolete Experience/Exploring components, outline model, and unused styles removed.
- Footer removed, while noindex metadata remains.
- Wrangler starter remains assets-only, pointing at out/, with public generated
  endpoints disabled. No Cloudflare account or deployment changes.

## Content locations

- src/content/portfolio.ts: intro, identity, navigation, section labels, approved
  About story, album-title emphasis, contact, and role-detail UI wording.
- src/content/experience.ts: exact CV headers plus sanitized draft narratives.
- src/content/component-review.ts: review instructions.
- src/styles/tokens.css: approved shared visual baseline.
- src/components/portfolio/: actual reusable components and adjacent CSS Modules.
- docs/scaffold-guide.md: current editing map.
- docs/section-structure.md: the implemented content structure and its rationale.

All role narratives are draft, not approved public copy. Confidential metrics,
financial outcomes, and internal architecture are not included in the new content.
The university role is explicitly pending because the CV supplied no description.
The original private CV was not copied into the repository. Existing original public
media remains unused by the UI, but would be copied by static export; review it before release.

## Resolved: short-page anchor selection

File: src/components/portfolio/ScrollRail.tsx.

The original bug was reproduced on the production build at 1440 x 1000: clicking
introductory About set #about but selected #contact at scrollY 1523, document height
2523. About and Contact share the same native, bottom-clamped anchor position.
The unconditional bottom override incorrectly discarded the explicit destination.

The rail now honors the selected anchor at its native scroll-margin-adjusted,
clamped position. Hash changes update it even without a scroll event. Moving away
releases the selection so manual scrolling follows section geometry, including
Contact at the bottom; a stale URL hash does not reselect About on the return trip.
A passive observation of ordinary anchor clicks also handles selecting the current
hash again, which does not emit hashchange. Native scrolling and focus behaviour
are untouched: no preventDefault, extra whitespace, CSS changes, or dependencies.

Persistent coverage: tests/scroll-rail.test.cjs runs the actual component effect
through the existing TypeScript compiler with a minimal browser/hook harness.
It is not a browser substitute. Both the original clamped-anchor regression and
the unchanged-hash reselection regression were observed failing before their fixes.
The normal yarn test command now includes these tests.

## Confirmed homepage copy follow-up

The two approved lines are applied in src/content/portfolio.ts and asserted by the
homepage HTTP test. That test was observed failing before the content update.
No other UI copy, CSS, layout components, or draft narratives were changed.
Lint, typecheck, production build, all 15 tests, static export, and diff whitespace
checks passed again after this copy change. Browser checks at 390px and 1440px
confirmed the exact wording with no horizontal overflow; the desktop About anchor
still selects About. Evidence: portfolio-structure-qa/homepage-copy-confirmed.json
in local scratch. The wider structural browser matrix below predates this copy-only
follow-up and was not rerun in full.

## Restored headline accent

The approved headline now breaks after "Always curious", with "about how things
work." on the second line in the existing blue-violet italic accent. This reuses
the original `.headline em` style without changing CSS, palette, or other layout.
The renderer preserves a space between styled lines so the full text remains
"Always curious about how things work." for reading, copying, and text assertions.
The homepage HTTP test covers both the exact text and emphasized second line;
the emphasis assertion was observed failing before restoration.

Lint, typecheck, production build, all 15 tests, static export, and diff checks
passed again. Production-browser checks at 390px and 1440px confirmed the separate
second line, italic style, original accent color, no horizontal overflow, and the
desktop About selection. Cropped headline screenshots were visually inspected at
both widths. Scratch evidence: portfolio-structure-qa/headline-accent.json and
headline-accent-390.png / headline-accent-1440.png. Other narrative copy stays draft.

## Introduction comma break and tint

The approved introduction now breaks after the comma. "even about the smallest
things." uses the existing blue-violet accent in normal sans-serif, without the
headline's italic treatment. The first phrase can still wrap naturally on mobile;
no nowrap or smaller font was introduced. Exact words, punctuation, and readable
inter-segment whitespace are preserved. The HTTP regression checks the full text
and accented continuation markup and was observed failing before implementation.

Lint, typecheck, production build, all 15 tests, static export, and diff checks
passed again. The build reported inherited outdated Browserslist data; export
reported its existing deprecation. No dependency changes were made.
Browser checks passed at widths 360, 390, 768, and 1440: exact full text, a separate
accented continuation in normal font style, and no horizontal overflow. Desktop
About selection remains correct. Mobile and desktop cropped screenshots were
visually inspected. Scratch evidence: portfolio-structure-qa/intro-comma-accent.json
and intro-comma-accent-390.png / intro-comma-accent-1440.png.

## Structural baseline verification

- corepack yarn lint: passed without ESLint errors/warnings.
- corepack yarn typecheck: passed.
- corepack yarn build: passed.
- corepack yarn test: all 15 tests passed (eight HTTP groups, seven effect tests).
- corepack yarn exec next export: passed.
- Verified all five out/work/<slug>.html files retain draft labels and paired
  contribution/impact content; out/404.html contains the useful custom 404.
- git diff --check: passed.

Final production-browser QA passed 32 unique route/viewport combinations: /,
/components, /work, and all five role pages at widths 360, 390, 768, and 1440.
No horizontal overflow, duplicate IDs, captured runtime/console errors, or footer
were found; every page had exactly one h1.

Scroll/navigation QA passed the original 1440 x 1000 About case, About <-> Contact
at identical scrollY 1523, fresh loads of all three section hashes, same-hash
reselection, manual scrolling (including actual wheel input), browser back/forward,
viewport resizing, and client-side role-detail -> homepage About navigation.
No rail remains on the role page. Saved browser evidence contains 19 scroll-state
observations and the 32 responsive combinations in temporary local scratch files:
portfolio-structure-qa/scroll-rail-final.json and responsive-final.json.
Earlier desktop/mobile layout screenshots remain in that scratch directory.

The final build had no warnings; static export still reports the inherited
next export deprecation on Next.js 13.3. Earlier sessions also reported outdated
Browserslist data. Dependency modernization remains separate release work.
See docs/scaffold-verification.md for verification scope and limitations.

## Next session: content, not layout

### About story approved; visual treatment pending

- The user approved the latest six-paragraph story without the suggested wording
  extension after "through to delivery". Preserve the full original fun-fact opening.
- Preserve the career timeline: games/Unity and mixed reality, then full-stack
  development. Interactive frontend/3D graphics describe an earlier interest;
  the current direction is backend systems, databases, infrastructure, and
  end-to-end technical ownership, not an equally weighted list of current interests.
- The approved story replaces the placeholder and old technical-only interests list;
  it is shared by the homepage and component review. Bio draft labelling is removed;
  role-detail drafts and site-wide noindex remain. Moon Safari keeps italic markup.
- Pending visual pass: improve paragraph readability with
  selective tint/highlights and consider a larger opening/fun-fact treatment.
  No new About styling has been applied yet; do not change the approved wording or
  homepage opening during the visual pass.

About follow-up verification: lint, typecheck, build, all 16 tests, export, and
diff checks passed. The new exact-copy test was observed failing before the update;
it compares all six rendered paragraphs verbatim on / and /components, checks the
album emphasis, and rejects the old draft/interest labels. Browser checks passed
eight combinations (/ and /components at 360, 390, 768, 1440px), with six paragraphs,
no horizontal overflow or captured runtime errors, and correct homepage About
selection. Mobile/desktop About screenshots were visually inspected. Scratch
evidence: portfolio-structure-qa/about-approved.json and about-approved-390.png /
about-approved-1440.png. Existing Browserslist and next export warnings remain.

1. Recheck git status and preserve the uncommitted rebuild.
2. Keep the confirmed homepage headline, introduction, and About story. The next
   About step is the requested restrained visual treatment, not more rewriting.
   Review remaining identity/contact wording separately; do not turn all interests
   into career strengths.
3. Review each contribution/impact draft, especially the university role with no
   supplied description. Keep exact CV headers, dates, order, and overlaps intact.
4. Preserve the approved layout unless the user explicitly requests a design change.
5. Before release, separately review dependencies, original public media, the
   component workspace, noindex metadata, and deployment approval.

Final QA used a self-started loopback production server at http://127.0.0.1:3140.
Do not assume a review server is still running; read README.md and start one when
needed. Use /components#review-role-detail and /work/royal-bank-of-canada to review
the role layout.

No commit, push, deployment, paid service, dependency upgrade, or Hermes configuration
change has been authorized. Do not reset the repo or manipulate session locks to resume.
