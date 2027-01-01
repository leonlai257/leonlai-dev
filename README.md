# Leon Lai Dev Profile

## Description

This is my personal profile website - check it out!

## Install

```sh
corepack yarn install --frozen-lockfile
```

## Development

```sh
corepack yarn dev
```

```sh
corepack yarn dev --hostname 127.0.0.1 --port 3138
```

## Lint and typecheck

```sh
corepack yarn lint
corepack yarn typecheck
```

## Production build and server

```sh
corepack yarn build
corepack yarn start
```

## Static build

```sh
corepack yarn build:static
```

```sh
corepack yarn build
corepack yarn exec next export
```

## Tests

```sh
corepack yarn test
```

```sh
DRAFT_ARTIFACT_ROOTS=.next/static,out corepack yarn test
```

```sh
SITE_BASE_URL=http://127.0.0.1:3138 corepack yarn test
```

```sh
corepack yarn test:static
```

## Full verification

```sh
corepack yarn verify:ci
```

## Deployment dry-run

```sh
corepack yarn deploy:dry-run
```

## Cloudflare build

```sh
corepack yarn verify:ci
```

## Cloudflare deploy

```sh
npx wrangler deploy
```
