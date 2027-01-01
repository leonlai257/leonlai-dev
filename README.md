# Engineering portfolio

A direct rebuild of the portfolio around backend engineering, full-stack systems,
and production delivery. This is a working design scaffold, not release-ready copy.

## Run locally

The scaffold was verified with Node 22 and Yarn Classic through Corepack.

```sh
corepack yarn install --frozen-lockfile
corepack yarn dev
```

Open http://localhost:3000. To use a different local port:

```sh
corepack yarn dev --hostname 127.0.0.1 --port 3138
```

## Public checkpoint routes

- `/`: rebuilt homepage.
- `/work`: CV-aligned work index.
- `/projects`: compatibility index showing the same work list.
- `/contact`: direct contact page.
- `/components`, all five `/work/<slug>` detail URLs, unknown routes, and retired
  project URLs return a useful HTTP 404. Unapproved details are not public pages.

There is no parallel `/preview` site or retained legacy UI.

The homepage is Introduction -> Work -> About -> Contact. Work rows contain only
CV employer, role, and dates, without links or unavailable-detail affordances. About
contains the approved personal story with interests incorporated into the prose.
Role-detail narratives remain archived drafts outside the runtime import graph.
Native section navigation scrolls smoothly, except with reduced motion enabled.
About has a larger fun-fact opening and selective highlights without changing its text.
There is no standalone
Exploring section or global footer. Earlier prototype detail URLs are retired.

## Edit content and design separately

- `src/content/portfolio.ts`: approved homepage opening and About story, labels, navigation, and links.
- `src/content/experience.ts`: only the five exact CV headers; no draft narratives.
- `src/content/about-presentation.ts`: approved-story presentation anchors, not biography.
- `src/content/role-detail.ts`: labels for the retained, unrouted detail components.
- `docs/drafts/public-checkpoint/`: twelve checksummed source snapshots and selective restore instructions; never import into the app or copy into public assets.
- `src/styles/tokens.css`: palette, fonts, spacing, content width, and radius.
- `src/styles/globals.css`: minimal document reset and keyboard focus rules.
- `src/components/portfolio/`: reusable sections and CSS Modules.
- `src/pages/`: public route composition and unconditional draft-route 404 gates.

See [the scaffold guide](docs/scaffold-guide.md) for component-by-component editing.
For the next content session, start with [the handoff](docs/HANDOFF.md).

## Verify

```sh
corepack yarn lint
corepack yarn typecheck
corepack yarn build
corepack yarn exec next export
DRAFT_ARTIFACT_ROOTS=.next/static,out corepack yarn test
git diff --check
```

Build and export before running the full gate. Keep DRAFT_ARTIFACT_ROOTS set so
the built-artifact exclusion test runs rather than skipping. The 26 tests include
archive integrity, draft isolation, About presentation, HTTP integration, and scroll-rail effect
regressions (including bottom-clamped anchors and same-hash reselection), using
the existing TypeScript compiler without extra dependencies. These deterministic
effect tests do not replace real-browser navigation QA.

The integration suite starts its own loopback-only
production server on an available port and stops it afterwards. Node 22 is the
verified test runtime. To test a server that is already running instead:

```sh
SITE_BASE_URL=http://127.0.0.1:3138 corepack yarn test
```

## Stack and scope

Next.js Pages Router, React, TypeScript, CSS Modules, and CSS custom properties.
No animation library, UI component framework, CMS, or backend service is needed.
Legacy GSAP, Radix icons, and Tailwind dependencies/configuration have been removed.
Original public images remain available for later content decisions, but the rebuilt
pages do not load them. The supplied private CV has not been copied into the repo.

The existing Next.js/React baseline is intentionally not upgraded in this scaffold
change. Dependency security/support review and runtime modernization remain release
prerequisites; successful local checks are not a security audit.

## Before release

The homepage opening and About story are approved; role narratives and other
unreviewed release copy remain provisional. Site-wide `noindex, nofollow` metadata
is intentional during review. It is not access control: never place confidential
material in these source files or public assets. The component review and role
details are gated to 404 and omitted from exported HTML/data. Repository archives
are not confidential if the repository itself is published.

Approve final public wording and case studies, decide which original media to keep,
review retained dependencies and old URL behavior, and approve any selective
restoration of archived drafts before exposure. No deployment is authorized by this checkpoint.

## Potential Cloudflare Workers migration

`wrangler.jsonc` is an assets-only migration starter pointing to `out/`, not to
`.next/` or an unimplemented Worker entry point. For the current Next.js 13.3
baseline, generate and inspect the static output locally with:

```sh
corepack yarn build
corepack yarn exec next export
```

The export command works on this baseline but is deprecated; replace it with the
supported static-export configuration during framework modernization. No build or
deployment hook has been added. Wrangler is not installed or authenticated by this
change, and no account, domain, route, or binding is configured. Generated
`workers.dev` and version/preview URLs are explicitly disabled.

Static assets and custom 404 routing are configured. SSR, server actions, or API
routes would require a separately evaluated runtime/adapter approach. Before any
upload, retain the draft-route gates and review all original public media copied
into `out/`. This configuration is not production release approval.
