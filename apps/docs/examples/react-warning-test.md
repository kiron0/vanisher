# React Warning Test

See what `VanisherReactWrapper` does when it runs inside Next.js.

## Test Component

```jsx
import { VanisherReactWrapper } from "vanisher/react";

export default function ReactWarningTest() {
  return (
    <VanisherReactWrapper
      deadline="2030-12-31T23:59:59Z"
      fallback={<div>Content has expired</div>}
    >
      <h2>Test Content</h2>
      <p>This content fades out by December 31st, 2030</p>
    </VanisherReactWrapper>
  );
}
```

## Expected Behavior

| Environment          | Content                               | Console     |
| -------------------- | ------------------------------------- | ----------- |
| React or Vite        | Rendered, fades                       | Nothing     |
| Next.js, development | Replaced by an incompatibility notice | One warning |
| Next.js, production  | Rendered, fades                       | Nothing     |

`fallback` appears only after the deadline, in every environment.

## Fixing the Warning

```javascript
import { VanisherNextWrapper } from "vanisher/next";
```

## Next Steps

- **[Next.js Warning Test](/examples/nextjs-warning-test)** - Test Next.js environment detection
- **[React Integration](/examples/react)** - Use VanisherJS with React
- **[API Reference](/api/react)** - React component documentation
