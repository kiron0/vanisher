# React

Install the package with `npm install vanisher`, then copy an example.

## Fade a component

```jsx
import { VanisherReactWrapper } from "vanisher/react";

export function Offer() {
  return (
    <VanisherReactWrapper
      startDate="2030-12-01T00:00:00Z"
      deadline="2030-12-31T23:59:59Z"
    >
      <h2>Summer sale</h2>
      <p>20% off all plans</p>
    </VanisherReactWrapper>
  );
}
```

To see it work, leave out `startDate` and set `deadline` to 10 seconds from now. Keep that date outside the component, so it stays the same on every render:

```jsx
const deadline = Date.now() + 10_000;

export function Offer() {
  return (
    <VanisherReactWrapper deadline={deadline}>
      <h2>Summer sale</h2>
    </VanisherReactWrapper>
  );
}
```

## Show a message after the deadline

```jsx
<VanisherReactWrapper
  startDate="2030-12-01T00:00:00Z"
  deadline="2030-12-31T23:59:59Z"
  fallback={<p>This offer has ended</p>}
>
  <h2>Summer sale</h2>
</VanisherReactWrapper>
```

## Run code at the deadline

```jsx
import { useState } from "react";
import { VanisherReactWrapper } from "vanisher/react";

export function Checkout() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <VanisherReactWrapper
        startDate="2030-12-01T00:00:00Z"
        deadline="2030-12-31T23:59:59Z"
        onDeadlineReached={() => setIsOpen(false)}
      >
        <h2>Early bird tickets</h2>
      </VanisherReactWrapper>
      <button disabled={!isOpen}>Buy ticket</button>
    </>
  );
}
```

## Use dates from your data

```jsx
export function Invoice({ invoice }) {
  if (invoice.isPaid) {
    return <InvoiceDetails invoice={invoice} />;
  }

  return (
    <VanisherReactWrapper
      startDate={invoice.sentAt}
      deadline={invoice.dueAt}
      fallback={<p>This invoice is overdue</p>}
    >
      <InvoiceDetails invoice={invoice} />
    </VanisherReactWrapper>
  );
}
```

When `dueAt` changes, the fade follows the new date.

## More

- [All props](/api/react)
- [Troubleshooting](/guide/troubleshooting)
