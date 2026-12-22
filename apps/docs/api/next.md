# Next.js Components

VanisherJS provides Next.js-optimized components for seamless integration with Next.js applications.

## `VanisherNextWrapper`

A Next.js component that wraps content and automatically fades it out based on a deadline, with built-in SSR considerations.

### Props

| Prop                | Type             | Required | Description                                                |
| ------------------- | ---------------- | -------- | ---------------------------------------------------------- |
| `deadline`          | `Date \| string \| number` | Yes      | The target date when opacity should reach 0                |
| `startDate` | `Date \| string \| number` | No | When the fade began (default: first render) |
| `children`          | `ReactNode`      | No       | The content to wrap and fade                               |
| `className`         | `string`         | No       | CSS class name for the wrapper div                         |
| `style`             | `CSSProperties`  | No       | Inline styles for the wrapper div                          |
| `onDeadlineReached` | `function`       | No       | Callback function called when deadline is reached          |
| `updateIntervalMs`  | `number`         | No       | How often to update opacity in milliseconds                |
| `fadeDurationMs`    | `number`         | No       | CSS transition duration in milliseconds                    |
| `fallback` | `ReactNode` | No | Content shown in place of `children` once the deadline is reached |

### Basic Usage

```jsx
"use client";

import { VanisherNextWrapper } from "vanisher/next";

export default function EventPage() {
  return (
    <VanisherNextWrapper deadline="2030-12-31T23:59:59">
      <div className="event-details">
        <h1>Annual Conference</h1>
        <p>Join us for an amazing event!</p>
        <p>Registration closes on December 31st</p>
      </div>
    </VanisherNextWrapper>
  );
}
```

### With Custom Styling

```jsx
"use client";

import { VanisherNextWrapper } from "vanisher/next";

export default function PromotionalPage() {
  return (
    <VanisherNextWrapper
      deadline="2030-12-31T23:59:59"
      className="promo-wrapper"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "2rem",
        borderRadius: "12px",
      }}
    >
      <h1>🎉 Limited Time Offer!</h1>
      <p>Get 50% off until December 31st, 2030</p>
      <button className="cta-button">Claim Offer</button>
    </VanisherNextWrapper>
  );
}
```

### With Dynamic Deadlines

```jsx
"use client";

import { VanisherNextWrapper } from "vanisher/next";

export default function DynamicPage({ endDate }) {
  return (
    <VanisherNextWrapper
      deadline={endDate}
      fallback={<div>Offer has expired</div>}
    >
      <div className="dynamic-content">
        <h1>Dynamic Content</h1>
        <p>This content will fade out based on the provided end date</p>
      </div>
    </VanisherNextWrapper>
  );
}
```

### With Callback Functions

```jsx
"use client";

import { VanisherNextWrapper } from "vanisher/next";

export default function CallbackPage() {
  const handleDeadlineReached = () => {
    // This will only run on the client side
    console.log("Deadline reached!");
    // You could trigger analytics, show modals, etc.
  };

  return (
    <VanisherNextWrapper
      deadline="2030-12-31T23:59:59"
      onDeadlineReached={handleDeadlineReached}
      fallback={<div>Content expired</div>}
    >
      <div className="callback-content">
        <h1>Content with Callback</h1>
        <p>This will trigger a callback when the deadline is reached</p>
      </div>
    </VanisherNextWrapper>
  );
}
```

## SSR Considerations

The `VanisherNextWrapper` is specifically designed for Next.js applications:

- `children` are rendered on the server, so they are present in the HTML even after the deadline. Do not send content that must stay private.
- If the deadline has passed at render time, the HTML is sent with `opacity: 0`.
- `fallback` replaces `children` in the browser once the deadline is reached, including on static pages built before the deadline.
- Outside Next.js the component still works and logs a warning during development.

## Best Practices

### 1. Always Provide Fallback

```jsx
<VanisherNextWrapper
  deadline="2030-12-31T23:59:59"
  fallback={<div>Content has expired</div>}
>
  {/* Main content */}
</VanisherNextWrapper>
```

### 2. Use Meaningful Fallback Content

```jsx
<VanisherNextWrapper
  deadline="2030-12-31T23:59:59"
  fallback={
    <div className="expired-message">
      <h2>This offer has expired</h2>
      <p>Check back for new offers soon!</p>
    </div>
  }
>
  {/* Expired content */}
</VanisherNextWrapper>
```

### 3. Handle Edge Cases

```jsx
<VanisherNextWrapper
  deadline={isValidDate(endDate) ? endDate : "2030-12-31T23:59:59"}
  fallback={<div>Content has expired</div>}
>
  {/* Content */}
</VanisherNextWrapper>
```

## "use client" Directive

The package ships with the `"use client"` directive, so you can render `VanisherNextWrapper` directly from a Server Component.

Add `"use client"` to your own file when you pass `onDeadlineReached`, because functions cannot cross from Server to Client Components. The Pages Router never needs the directive.

## Integration with Next.js Features

### App Router

```jsx
// app/page.tsx
import { VanisherNextWrapper } from "vanisher/next";

export default function Page() {
  return (
    <VanisherNextWrapper deadline="2030-12-31T23:59:59">
      <h1>App Router Page</h1>
    </VanisherNextWrapper>
  );
}
```

### Pages Router

```jsx
// pages/index.tsx
// No "use client" directive needed for Pages Router

import { VanisherNextWrapper } from "vanisher/next";

export default function HomePage() {
  return (
    <VanisherNextWrapper deadline="2030-12-31T23:59:59">
      <h1>Pages Router Page</h1>
    </VanisherNextWrapper>
  );
}
```

### Dynamic Routes

```jsx
// pages/offers/[id].tsx
import { VanisherNextWrapper } from "vanisher/next";

export default function OfferPage({ offer }) {
  return (
    <VanisherNextWrapper deadline={offer.expiryDate}>
      <h1>{offer.title}</h1>
      <p>{offer.description}</p>
    </VanisherNextWrapper>
  );
}
```

## Next Steps

- [React Components](/api/react) - React-specific components
- [Core API](/api/core-api) - Core VanisherJS functionality
- [Types](/api/types) - TypeScript type definitions
- [Examples](/examples/overview) - Next.js usage examples
