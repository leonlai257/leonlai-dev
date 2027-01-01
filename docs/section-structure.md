# Section structure: content proposal

Status: public checkpoint verified. The approved personal/editorial layout and
palette are retained. Work / About / Contact, CV-only noninteractive work rows,
smooth native navigation, About emphasis, and footer removal are implemented.
Role details and component review return 404; drafts are preserved outside the
runtime import graph. See HANDOFF.md for verification and manual-commit guidance.

## Homepage

Introduction -> Work -> About -> Contact.

Use the same three destinations in the introductory links and desktop reading rail.
Do not retain separate selected-work and experience lists that repeat each other.
Do not add a replacement section merely to preserve the old section count.

## Work

A concise reverse-chronological index, matching the supplied CV's experience entries.
Each noninteractive row shows employer, exact role title, and dates. No description,
impact bullets, skill tags, or invented metrics appear in this homepage list.

The CV includes overlapping periods; preserve them rather than normalizing them.
Freelance remains one experience entry; its archived client context must not be
silently promoted to extra employment entries.

The experience entries supplied by the CV are:
- Royal Bank of Canada: Senior Full-Stack Developer, Sep 2024 - Present.
- Freelance: Full-Stack Developer, Feb 2023 - Sep 2024.
- Gusto Collective: Full-Stack Developer, Oct 2022 - May 2023.
- Aigniter Technology Limited: Software Engineer, Sep 2021 - Oct 2022.
- The Chinese University of Hong Kong: Mixed Reality Developer, Oct 2019 - Feb 2022.

## Role detail pages — archived, not publicly routed

The following is retained guidance for future approved detail pages, not a request
to expose drafts. All five `/work/<slug>` routes and `/components` currently return
useful HTTP 404s and produce no exported HTML or data. Twelve checksummed source
snapshots are preserved in `docs/drafts/public-checkpoint/`; restore selectively
only after approval. Shared WorkDetail/ContributionPair components remain unrouted.

Lead with employer, role, dates, and a short factual context statement. Follow with
paired editorial rows rather than dashboard cards or two disconnected bullet lists:

- Contribution: what was built, changed, or owned; specific personal responsibility.
- Impact: what that contribution enabled or improved, supported by approved evidence.

Each pair should make the relationship readable without requiring hover or toggling.
Stack contribution above impact on narrow screens. Use typography, spacing, and a
small connecting arrow or rule for hierarchy, not oversized statistics or charts.

Where useful, include one substantive, safe visual artifact: a public product image,
an approved small before/after workflow, or an explicitly abstract explanatory sketch.
Never reconstruct or invent internal architecture for visual decoration. A role page
without an image is acceptable when the text is the strongest available evidence.

Use the CV as a factual starting point, not permission to republish confidential
metrics or financial outcomes. Preserve distinctions between individual contribution
and team outcomes. Review any impact language before publication; qualitative evidence
is valid. Do not add responsibilities to entries where the CV gives no description.

## About

A personal biography rather than another skills summary:
- What first drew the author into building software.
- A few meaningful changes in direction and what prompted them.
- How those experiences relate to the present engineering focus.
- A short, plain closing sentence about current interests, if it adds something real.

The six paragraphs in `src/content/portfolio.ts` are approved verbatim. Preserve
the fun-fact opening, career progression, personal interests, and italic album
title. The larger opening, tinted monospace label, paragraph spacing, and selective
focus/ownership highlights are presentation only, not permission to rewrite copy.

## Exploring

Remove the standalone section and its navigation destination. Fold a simplified
selection of genuine current interests into About; do not rename the same generic
list to another aspirational heading.

Optional future addition: Notes or On the side, but only when actual useful writing
or personal work exists and the user wants to share it. No empty blog or fabricated
learning log is needed for this release.

## Contact and footer

Keep the approved contact section. It becomes the natural end of the page.
The global footer is removed, including its draft slogan and review link. The
component workspace returns 404. Noindex metadata remains; hiding routes or removing
a visible draft label does not approve draft content or make a public repo private.

## Next content session

The generic project outlines and duplicate experience/exploration sections have
been removed. The public checkpoint exposes only CV headers; role narratives and
review source remain archived. The approved personal bio is complete. Review any
future role narratives before selectively restoring their routes.
Do not restart the approved layout unless a concrete content-fitting issue appears.
