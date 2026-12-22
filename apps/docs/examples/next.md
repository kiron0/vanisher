# Next.js

Install the package with `npm install vanisher`, then copy an example. They work with the App Router and the Pages Router.

## Fade part of a page

```jsx
import { VanisherNextWrapper } from "vanisher/next";

export default function Page() {
  return (
    <VanisherNextWrapper
      startDate="2030-12-01T00:00:00Z"
      deadline="2030-12-31T23:59:59Z"
      fallback={<p>This offer has ended</p>}
    >
      <h2>Summer sale</h2>
      <p>20% off all plans</p>
    </VanisherNextWrapper>
  );
}
```

`fallback` replaces the content once the deadline arrives.

## Fade the whole site

Wrap `children` in your root layout:

```jsx
import { VanisherNextWrapper } from "vanisher/next";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <VanisherNextWrapper
          startDate="2030-12-01T00:00:00Z"
          deadline="2030-12-31T23:59:59Z"
          fallback={<p>This site is currently unavailable</p>}
        >
          {children}
        </VanisherNextWrapper>
      </body>
    </html>
  );
}
```

## Run code at the deadline

Add `"use client"` as the first line of the file, because the code runs in the browser:

```jsx
"use client";

import { useRouter } from "next/navigation";
import { VanisherNextWrapper } from "vanisher/next";

export function Offer() {
  const router = useRouter();

  return (
    <VanisherNextWrapper
      startDate="2030-12-01T00:00:00Z"
      deadline="2030-12-31T23:59:59Z"
      onDeadlineReached={() => router.push("/offer-ended")}
    >
      <h2>Summer sale</h2>
    </VanisherNextWrapper>
  );
}
```

`next/navigation` is for the App Router. In the Pages Router, import `useRouter` from `next/router`.

## Keep expired content private

Fading does not remove content from the page source. To keep it private, [check the date on the server](/api/next#what-the-server-sends).

## More

- [All props](/api/next)
- [Troubleshooting](/guide/troubleshooting)
