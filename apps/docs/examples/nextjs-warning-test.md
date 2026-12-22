# Next.js Warning Test

See what `VanisherNextWrapper` does inside and outside Next.js.

## Test Component

```jsx
"use client";

import { VanisherNextWrapper } from "vanisher/next";

export default function NextJSWarningTest() {
  return (
    <VanisherNextWrapper
      deadline="2030-12-31T23:59:59Z"
      fallback={<div>Content has expired</div>}
    >
      <h2>Test Content</h2>
      <p>This content fades out by December 31st, 2030</p>
    </VanisherNextWrapper>
  );
}
```

## Expected Behavior

| Environment                | Content                        | Console     |
| -------------------------- | ------------------------------ | ----------- |
| Next.js                    | Rendered on the server, fades  | Nothing     |
| React or Vite, development | Rendered in the browser, fades | One warning |
| React or Vite, production  | Rendered in the browser, fades | Nothing     |

`fallback` appears only after the deadline, in every environment.

## Next Steps

- **[React Warning Test](/examples/react-warning-test)** - Test React environment detection
- **[Next.js Integration](/examples/next)** - Use VanisherJS with Next.js
- **[API Reference](/api/next)** - Next.js component documentation
