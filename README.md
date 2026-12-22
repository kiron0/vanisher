<p align="center">
  <img src="apps/docs/public/logo.png" width="96" height="96" alt="VanisherJS icon" />
</p>

<h1 align="center">VanisherJS</h1>

<p align="center">
  Fade any web page, or one part of it, until it disappears at your deadline.
</p>

<p align="center">
  <a href="https://github.com/kiron0/vanisher/actions/workflows/ci.yml"><img src="https://github.com/kiron0/vanisher/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://www.npmjs.com/package/vanisher"><img src="https://img.shields.io/npm/v/vanisher?color=f97015" alt="npm version" /></a>
  <img src="https://img.shields.io/badge/types-included-3178c6?logo=typescript&logoColor=white" alt="TypeScript types included" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license" /></a>
</p>

<p align="center">
  <a href="https://vanisher.js.org"><strong>Documentation</strong></a> ·
  <a href="https://vanisher.js.org/guide/quick-start">Quick start</a> ·
  <a href="https://vanisher.js.org/examples/overview">Examples</a> ·
  <a href="apps/package/CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img src=".github/assets/hero.png" width="100%" alt="The same invoice with 30, 15, and 3 days left: fully visible, half faded, and almost gone" />
</p>

## Features

- **One element or the whole page.** Pass a CSS selector, or leave it out to fade everything.
- **Survives a reload.** Set a start date and the fade continues where it should be.
- **On time.** Your code runs once, exactly at the deadline.
- **Easy to undo.** Extend the deadline or restore the element whenever you want.
- **React and Next.js components.** Show something else once the deadline has passed.
- **Small.** No runtime dependencies, and TypeScript types are included.

## Install

```bash
npm install vanisher
```

Works with yarn, pnpm, and bun too. No build step? Use the [script tag](#script-tag).

## Use it

### JavaScript

```js
import { createVanisher } from "vanisher";

const vanisher = createVanisher({
  targetElement: "#offer",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
  onDeadlineReached: () => console.log("The offer has ended"),
});
```

Want to see it now? Leave out `startDate` and set `deadline: Date.now() + 10_000`. It fades in 10 seconds.

### React

```jsx
import { VanisherReactWrapper } from "vanisher/react";

export function Offer() {
  return (
    <VanisherReactWrapper
      startDate="2030-12-01T00:00:00Z"
      deadline="2030-12-31T23:59:59Z"
      fallback={<p>This offer has ended</p>}
    >
      <h2>Summer sale</h2>
    </VanisherReactWrapper>
  );
}
```

### Next.js

```jsx
import { VanisherNextWrapper } from "vanisher/next";
```

Same props as React, and it works in Server Components. Add `"use client"` to your file only when you pass `onDeadlineReached`.

### Script tag

```html
<script
  src="https://unpkg.com/vanisher@1.1.0/dist/index.js"
  data-target="#offer"
  data-start-date="2030-12-01T00:00:00Z"
  data-deadline="2030-12-31T23:59:59Z"
></script>
```

Without `data-target`, the whole page fades.

## Options

Only `deadline` is required. Dates can be a string, a `Date`, or a timestamp in milliseconds.

| Option              | What it does                     | Default        |
| ------------------- | -------------------------------- | -------------- |
| `deadline`          | When the content is gone         | Required       |
| `startDate`         | When the fade begins             | Page load      |
| `targetElement`     | A CSS selector or an element     | The whole page |
| `onDeadlineReached` | Runs once at the deadline        | None           |
| `updateIntervalMs`  | How often the opacity is updated | Chosen for you |
| `fadeDurationMs`    | Length of each opacity change    | `300`          |

The components take these as props, except `targetElement`, plus `fallback`, `className`, and `style`.

`createVanisher` returns an object with `getStatus()`, `updateOptions()`, `reset()`, `destroy()`, and more. See the [JavaScript API](https://vanisher.js.org/api/core-api).

> [!IMPORTANT]
> VanisherJS changes how content looks, not who can read it. The content stays in the page source, so check payments and access on your server.

## Development

| Folder                         | What is inside             |
| ------------------------------ | -------------------------- |
| [`apps/package`](apps/package) | The `vanisher` npm package |
| [`apps/docs`](apps/docs)       | The documentation site     |

With Node.js 22.22.2 or newer:

```bash
npm ci
npm run check
npm run docs:dev
```

`npm run check` runs the format check, type-check, tests, and build.

**Release:** update the version in `apps/package/package.json` and add an entry to the [changelog](apps/package/CHANGELOG.md). Once CI passes on `main`, the tag and GitHub release are created for you. Then run `npm run package:publish`.

## License

MIT © [Toufiq Hasan Kiron](https://github.com/kiron0)
