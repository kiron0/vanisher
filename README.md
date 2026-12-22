<img src="https://vanisher.js.org/logo.png" alt="" width="72" height="72">

# VanisherJS

Fade any page or element out by its deadline. Set a date, and VanisherJS lowers the opacity as it gets closer, until nothing is left to see or click.

[Documentation](https://vanisher.js.org) · [npm](https://www.npmjs.com/package/vanisher) · [Changelog](apps/package/CHANGELOG.md)

![The same invoice at 30, 15, and 3 days left, fading each time](https://vanisher.js.org/og-image.png)

## Install

```bash
npm install vanisher
```

## Usage

```javascript
import { createVanisher } from "vanisher";

const vanisher = createVanisher({
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
  targetElement: "#invoice",
  onDeadlineReached: () => console.log("Overdue"),
});
```

Call `vanisher.updateOptions({ deadline })` to move the deadline, and `vanisher.destroy()` to stop and restore the element's own styles.

### React

```jsx
import { VanisherReactWrapper } from "vanisher/react";

export function Invoice() {
  return (
    <VanisherReactWrapper
      deadline="2030-12-31T23:59:59Z"
      fallback={<p>This invoice is overdue</p>}
    >
      <h1>Invoice 0142</h1>
    </VanisherReactWrapper>
  );
}
```

### Next.js

Use `VanisherNextWrapper` from `vanisher/next`. It takes the same props and can be rendered from a Server Component. Add `"use client"` to your file when you pass `onDeadlineReached`.

## Options

| Option              | Type                       | Default                                  |
| ------------------- | -------------------------- | ---------------------------------------- |
| `deadline`          | `Date \| string \| number` | Required                                 |
| `startDate`         | `Date \| string \| number` | Page load                                |
| `targetElement`     | `string \| HTMLElement`    | `"body"`                                 |
| `updateIntervalMs`  | `number`                   | 1 hour, or 1% of the period when shorter |
| `fadeDurationMs`    | `number`                   | `300`                                    |
| `onDeadlineReached` | `() => void`               | None                                     |

Set `startDate` to keep the fade's progress across page loads. Without it, every reload starts again at full opacity.

The React and Next.js wrappers take the same options except `targetElement`, plus `className`, `style`, and `fallback`, which replaces the content once the deadline is reached.

### Script Tag

```html
<script
  src="https://unpkg.com/vanisher@1.1.0/dist/index.js"
  data-deadline="2030-12-31T23:59:59Z"
  data-start-date="2030-12-01T00:00:00Z"
  data-target="#promo"
></script>
```

`data-start-date` and `data-target` are optional. Without `data-target`, the whole page fades.

## Security

VanisherJS only changes how content looks in the browser. The content stays in the page source, so enforce payment, trial, and access rules on your server.

## Development

| Path                           | Contents                                     |
| ------------------------------ | -------------------------------------------- |
| [`apps/package`](apps/package) | The `vanisher` npm package                   |
| [`apps/docs`](apps/docs)       | The documentation site, built with VitePress |

Requires Node.js 22.22.2 or newer.

```bash
npm ci
npm run check
npm run docs:dev
```

`npm run check` runs the format check, type-check, tests, and build.

To release, update the version in `apps/package/package.json` and add an entry to its changelog. After CI passes on `main`, the tag and GitHub release are created automatically. Publish to npm with `npm run package:publish`.

## License

[MIT](LICENSE)
