# VanisherJS

Gradually fades out any website or element by reducing opacity over time until a specified deadline. Perfect for unpaid invoices, expiring offers, or time-sensitive content. Includes React and Next.js components, dynamic updates, and full TypeScript support.

## Features

- Deadline-based opacity control
- Lightweight with zero dependencies
- Framework agnostic (vanilla JS, React, Next.js)
- Full TypeScript support
- Responsive and customizable

## Quick Start

```bash
npm install vanisher
```

### Basic Usage

```javascript
import { createVanisher } from "vanisher";

const vanisher = createVanisher({
  deadline: "2031-01-01T23:59:59",
  targetElement: "#my-element",
});
```

### React Component

```jsx
import { VanisherReactWrapper } from "vanisher/react";

function App() {
  return (
    <VanisherReactWrapper deadline="2031-01-01T23:59:59">
      <h1>This content will fade out by January 1st, 2031</h1>
    </VanisherReactWrapper>
  );
}
```

### Next.js Component

```jsx
"use client";

import { VanisherNextWrapper } from "vanisher/next";

export default function Page() {
  return (
    <VanisherNextWrapper
      deadline="2031-01-01T23:59:59"
      fallback={<div>Content has expired</div>}
    >
      <h1>Next.js optimized fading content</h1>
    </VanisherNextWrapper>
  );
}
```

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

## Package Exports

```javascript
// Core functionality
import { createVanisher } from "vanisher";

// React components
import { VanisherReactWrapper } from "vanisher/react";

// Next.js components
import { VanisherNextWrapper } from "vanisher/next";
```

## Documentation

**[Full Documentation](https://vanisher.js.org)** - Complete guides, API reference, and examples

## License

MIT License - see [LICENSE](https://github.com/kiron0/vanisher/blob/main/LICENSE) for details.

---

_"VanisherJS: Fade out by deadline"_
