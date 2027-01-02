# Leon Lai Dev Profile

## Description

This is my personal profile website - check it out!

## Install

```sh
# Install locked dependencies without updating yarn.lock.
corepack yarn install --frozen-lockfile
```

## Development

```sh
# Start the local development server.
corepack yarn dev
```

```sh
# Use loopback only and a custom port.
corepack yarn dev --hostname 127.0.0.1 --port 3138
```

## Lint and typecheck

```sh
# Check lint rules.
corepack yarn lint
# Check TypeScript without emitting files.
corepack yarn typecheck
```

## Production build and server

```sh
# Build the Next.js server output, not the static export.
corepack yarn build:server
# Serve the existing production build locally.
corepack yarn start
```

## Static build

```sh
# Build and export the static site to out/.
corepack yarn build
# Explicit static-build alias.
corepack yarn build:static
```

```sh
# Equivalent two-step static build.
corepack yarn build:server
corepack yarn exec next export
```

## Tests

```sh
# Run all tests after build:static; the optional draft-artifact scan is skipped.
corepack yarn test
```

```sh
# Include the draft-artifact scan. Requires build:static first.
DRAFT_ARTIFACT_ROOTS=.next/static,out corepack yarn test
```

`docs/` contains optional local working notes and drafts and is ignored by Git.
Fresh checkouts do not need it. Public-field, route, import-boundary, and artifact
checks run without it; narrative-phrase checks additionally use the archive when
present. Archive checksum validation is opt-in with
`VERIFY_LOCAL_DRAFT_ARCHIVE=1 corepack yarn test` and requires the local archive.

```sh
# Reuse an existing Next production server for HTTP tests.
# Static tests still start local Wrangler; build:static is required.
SITE_BASE_URL=http://127.0.0.1:3138 corepack yarn test
```

```sh
# Test out/ through local Wrangler; no deployment. Run build:static first.
corepack yarn test:static
```

## Full verification

```sh
# Frozen install, clean build/export, all tests and deploy dry-run; no upload.
# Recreates .next/ and out/: stop other servers/builds using them first.
corepack yarn verify:ci
```

## Deployment dry-run

```sh
# Validate packaging without uploading. Requires build:static first.
corepack yarn deploy:dry-run
```

## Cloudflare build

The default `build` command generates `out/` for Wrangler. Use `verify:ci`
to additionally run the full verification suite before deployment.

```sh
# Set this as the Cloudflare Workers Builds Build command.
corepack yarn verify:ci
```

## Cloudflare deploy

```sh
# Real upload to Cloudflare: run only after verification and approval.
npx wrangler deploy
```
