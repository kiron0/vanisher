# Next.js Component

`VanisherNextWrapper` fades everything you put inside it.

```jsx
import { VanisherNextWrapper } from "vanisher/next";

export function Offer() {
  return (
    <VanisherNextWrapper
      startDate="2030-12-01T00:00:00Z"
      deadline="2030-12-31T23:59:59Z"
      fallback={<p>This offer has ended</p>}
    >
      <h2>Summer sale</h2>
    </VanisherNextWrapper>
  );
}
```

## Props

Only `deadline` is required.

| Prop                | What it does                                    | If you leave it out              |
| ------------------- | ----------------------------------------------- | -------------------------------- |
| `deadline`          | When the content is gone                        | Required                         |
| `startDate`         | When the fade begins                            | When the component first appears |
| `children`          | The content that fades                          | Nothing                          |
| `fallback`          | What to show instead, once the deadline arrives | An empty space                   |
| `onDeadlineReached` | Runs your code at the deadline                  | Nothing runs                     |
| `updateIntervalMs`  | How often the opacity is updated                | Chosen for you                   |
| `fadeDurationMs`    | How smooth each update looks                    | `300`                            |
| `className`         | CSS class for the wrapper `<div>`               | None                             |
| `style`             | Inline styles for the wrapper `<div>`           | None                             |

[Options](/guide/configuration) explains each one in detail.

## Good to know

- It works with the App Router and the Pages Router.
- You can use it in a Server Component. Add `"use client"` to your file only when you pass `onDeadlineReached`.
- When the page re-renders, the fade continues. It does not start again.
- If the date is invalid, the content stays visible and the error is logged in the console.

## What the server sends

The server always sends `children` in the HTML, even after the deadline. The browser then hides them or shows `fallback`.

This means expired content can still be read in the page source. If it must stay private, check the date on the server and don't render it:

```jsx
export default async function Page() {
  const offer = await getOffer();

  if (new Date(offer.endsAt) <= new Date()) {
    return <p>This offer has ended</p>;
  }

  return (
    <VanisherNextWrapper startDate={offer.startsAt} deadline={offer.endsAt}>
      <h2>{offer.title}</h2>
    </VanisherNextWrapper>
  );
}
```

This check needs a page that is rendered on each request. On a static page, it only runs when the page is built.

[See Next.js examples](/examples/next)
