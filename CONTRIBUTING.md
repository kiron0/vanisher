# Contributing

Thanks for contributing to `vanisher`.

## Development Setup

1. Use Node.js 22.22.2 or newer. Install the locked dependencies:

```bash
npm ci
```

2. Start the documentation site:

```bash
npm run docs:dev
```

3. Rebuild the package while you edit it, in a second terminal:

```bash
npm run package:dev
```

## Project Areas

- `apps/package/src/`: the library
- `apps/package/tests/`: library tests
- `apps/docs/`: the documentation site, built with VitePress

## Contribution Workflow

1. Create a branch from `main`.
2. Make focused changes.
3. Add or update tests when behavior changes.
4. Update the docs when an option, method, or prop changes.
5. Run the local checks.
6. Open the pull request against `main`.

## Local Checks

```bash
npm run check
npm run docs:build
```

`npm run check` runs the format check, type-check, tests, and package build. CI also installs the packed package with React 17, 18, and 19.

To fix formatting:

```bash
npm run format --workspace=vanisher
```

## Testing

The project uses `vitest` with `jsdom`.

- `behavior.test.ts` and `index.test.ts`: the core library
- `wrappers.test.tsx`: the React and Next.js components
- `browser.test.ts`: the script tag
- `package-smoke.mjs`: the packed package, run by CI

Test what a user would see, not how the code works inside. Use fake timers for anything that depends on time.

## Releasing

For maintainers:

1. Update the version in `apps/package/package.json`, then run `npm install` to update the lockfile.
2. Update the version in the script tag examples in the READMEs and docs.
3. Add an entry to `apps/package/CHANGELOG.md`.
4. Merge to `main`. Once CI passes, the tag and GitHub release are created automatically.
5. Publish to npm from an updated `main`:

```bash
npm run package:publish
```
