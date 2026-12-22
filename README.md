# VanisherJS

VanisherJS fades a web page, or one part of it, until it disappears at a deadline you set. It works with plain JavaScript, React, Next.js, or a single script tag.

Documentation and live demo: [vanisher.js.org](https://vanisher.js.org)

![The same invoice at 30, 15, and 3 days left, fading each time](https://vanisher.js.org/og-image.png)

## Features

- Fade one element or the whole page
- Keep the fade's progress across page loads with a start date
- Run your own code once, exactly at the deadline
- Extend the deadline, reset the fade, or restore the element at any time
- React and Next.js components, with content to show after the deadline
- TypeScript types included, no runtime dependencies

## Installation

```bash
npm install vanisher
```

Or load it from a CDN, without installing anything:

```html
<script src="https://unpkg.com/vanisher@1.1.0/dist/index.js"></script>
```

## Quick Start

```js
import { createVanisher } from "vanisher";

const vanisher = createVanisher({
  targetElement: "#offer",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
  onDeadlineReached: () => console.log("The offer has ended"),
});
```

To see it work right away, leave out `startDate` and set `deadline: Date.now() + 10_000`.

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

Use `VanisherNextWrapper` from `vanisher/next`. It takes the same props and works in Server Components. Add `"use client"` to your file only when you pass `onDeadlineReached`.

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

| Option              | What it does                     | Default                                      |
| ------------------- | -------------------------------- | -------------------------------------------- |
| `deadline`          | When the content is gone         | Required                                     |
| `startDate`         | When the fade begins             | Page load                                    |
| `targetElement`     | A CSS selector or an element     | The whole page                               |
| `onDeadlineReached` | Runs once at the deadline        | None                                         |
| `updateIntervalMs`  | How often the opacity is updated | 1 hour, or 1% of the total time when shorter |
| `fadeDurationMs`    | Length of each opacity change    | `300`                                        |

Dates can be a string, a `Date`, or a timestamp in milliseconds.

The components take the same options as props, except `targetElement`, plus `fallback`, `className`, and `style`.

## Methods

| Method                   | What it does                                                               |
| ------------------------ | -------------------------------------------------------------------------- |
| `getStatus()`            | Returns `opacity`, `daysRemaining`, `hoursRemaining`, and `isActive`       |
| `getDaysRemaining()`     | Returns the full days left                                                 |
| `getDeadlineDate()`      | Returns the deadline as a `Date`                                           |
| `updateOptions(options)` | Changes the deadline or any other option                                   |
| `reset()`                | Starts the fade again from now, or recalculates it from `startDate` if set |
| `destroy()`              | Stops the fade and restores the element's own styles                       |

## Requirements

- React 17+, only for `vanisher/react` and `vanisher/next`
- Chrome 102+, Edge 102+, Safari 15.5+, or Firefox 112+ for full support

## Notes

- Without `startDate`, every page load starts the fade again at full opacity.
- A deadline in the past hides the content as soon as the page loads.
- VanisherJS only changes how content looks. The content stays in the page source, so enforce payment and access rules on your server.

## Development

This repository has two workspaces: [`apps/package`](apps/package) is the npm package and [`apps/docs`](apps/docs) is the documentation site. It requires Node.js 22.22.2 or newer.

```bash
npm ci
npm run check
npm run docs:dev
```

`npm run check` runs the format check, type-check, tests, and build.

To release, update the version in `apps/package/package.json` and add an entry to [the changelog](apps/package/CHANGELOG.md). Once CI passes on `main`, the tag and GitHub release are created automatically. Then publish to npm with `npm run package:publish`.

## License

MIT © Toufiq Hasan Kiron

_"VanisherJS: Fade out by deadline"_
