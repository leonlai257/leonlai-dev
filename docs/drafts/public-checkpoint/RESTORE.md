# Unapproved role and review archive

This is repository-only source material, not a publication surface. Do not copy this directory into `public`, import it from application code, or include it in a static hosting output.

The 12 `.txt` snapshots preserve the exact pre-checkpoint bytes of their source paths. `manifest.json` records SHA-256 hashes. They contain all five complete role objects, five contexts, five technology arrays, and 11 contribution/impact pairs (including the pending role), plus the detail/review rendering source, labels, and CSS. The original full portfolio module is a restoration reference only: do not overwrite later approved biography or identity changes with this snapshot.

## Restore for a separately authorized content review

1. Review and approve the wording and disclosure boundaries before returning any role narrative to a public route. Noindex is not access control.
2. Compare each `.txt` snapshot against its manifest `source` path; selectively merge rather than overwrite ongoing work. Strip only the final `.txt` extension when restoring source files. Keep the public CV summary data separate from narrative data.
3. `WorkDetail.tsx`, `ContributionPair.tsx`, and their CSS remain reusable in `src/components/portfolio`; their labels now live in the unrouted `src/content/role-detail.ts` rather than shared `portfolio.rolePage`. Adapt the archived review route to that separation. The archived full role route and work-row link styles show the original implementation.
4. Only after approval, replace the current `notFound` route gates and add explicit approved static paths. Restoring the archived route verbatim would republish every draft. Do not import an archive snapshot directly.
5. Revise draft-exclusion assertions deliberately for any newly approved content, preserving exclusion checks for all remaining drafts. Rebuild from clean generated output, run HTTP route tests, and inspect exported HTML, JSON and browser bundles before publishing.

## Checkpoint verification

Source checks: `node --test tests/draft-exposure.test.cjs tests/scroll-rail.test.cjs`.
After a fresh production build and export, run `DRAFT_ARTIFACT_ROOTS=.next/static,out node --test tests/draft-exposure.test.cjs` and the full HTTP suite (`node --test tests/*.test.cjs`, optionally using `SITE_BASE_URL`). The artifact check intentionally skips until explicit roots are supplied; stale generated output must not be shipped. Original public media remains a separate release-review concern and has not been deleted.
