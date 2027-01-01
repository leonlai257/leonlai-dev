# CI verification

## Shared entrypoint

Run `corepack yarn verify:ci` from the repository root. The same command is used
by `.github/workflows/verify.yml` and can be used as the Cloudflare Workers Builds
Build command. It does not deploy.

The command:

1. Requires the exact Node version in `.node-version` and Yarn version in the
   `packageManager` field.
2. Runs a frozen installation, explicitly including development dependencies.
   Wrangler is an exact-version development dependency. The lockfile must remain
   byte-for-byte unchanged.
3. Runs lint and typecheck.
4. Removes only ignored, untracked `.next/` and `out/` directories. Symlinks and
   tracked generated files are rejected. Do not run this command alongside a
   development/production server or another build using those directories.
5. Runs `build:static`, requires all public HTML entrypoints and a custom 404, and
   rejects exported draft detail/review HTML or page data.
6. Runs the complete test suite with `DRAFT_ARTIFACT_ROOTS=.next/static,out` set.
   A supplied `SITE_BASE_URL` is removed so verification owns its test servers.
7. Runs the pinned Wrangler deployment dry-run without uploading.
8. Checks unstaged and staged whitespace without changing the index.

Generated output, local runtime state, logs and dry-run output remain ignored.
Missing output and version mismatches are failures, not skipped checks.

## Static-hosting smoke tests

`corepack yarn test:static` requires an existing static build. The tests launch
pinned Wrangler in local-only mode on a free loopback port with the real
`wrangler.jsonc`, not a custom approximation of Cloudflare routing or `next start`.

Coverage includes exact exported homepage bytes, direct index navigation and
repeat loads, canonical redirects, generated JS/CSS/public asset bytes, useful
404s for hidden role/review and retired/invalid paths, and missing draft page data.
With `auto-trailing-slash`, exported `work.html` is canonical at `/work`, while
`/work/` and `/work.html` redirect to it. No route-policy changes are made by tests.
The existing Next production-server tests remain a separate layer.

Cloudflare credential environment variables are not forwarded to local hosting
or verification subprocesses. The PR workflow provides no deployment secrets and
uses read-only repository permissions with persisted checkout credentials disabled.
Only `deploy --dry-run` is part of verification; real deployment is separate.

## Workflow and deployment boundary

The workflow targets Ubuntu 24.04, reads `.node-version`, and runs on pull requests,
pushes to `master`/`develop`, and manual dispatch. Action revisions are SHA-pinned;
there is a 15-minute timeout and superseded runs are cancelled. It deliberately
uses a fresh dependency installation and rebuild rather than cached build output.

After committing/pushing the workflow, inspect the actual GitHub run. A parsed or
linted workflow is not proof that a Linux runner has passed. The workflow has been
validated with actionlint locally; local full verification has also passed in a
fresh directory without `node_modules`, `.next/`, or `out/`. The inspected local
Docker daemon was unavailable, so no local Linux-container execution is claimed.

To enforce passing checks before merging, separately configure branch protection
or a ruleset requiring the `Linux verification` check. Adding the workflow alone
does not create that policy or gate Cloudflare's independently triggered builds.

Cloudflare Workers Builds settings are outside the Wrangler runtime config. Use
`corepack yarn verify:ci` as its Build command, the repository root as its root
directory, and keep real deployment in its separately authorized Deploy command.
A deployment success still needs live verification of permissions, domains, and
hosting behavior; local smoke tests and dry-run cannot establish those conditions.

The retained Next.js baseline reports outdated Browserslist data on cold builds
and a deprecated `next export` warning. These are not suppressed or fixed by this
CI work; framework modernization remains a separate task.
