---
layout: home
title: "VanisherJS - Fade any page out by its deadline"
titleTemplate: false

hero:
  name: VanisherJS
  text: Fade any page out by its deadline
  tagline: Set a date. VanisherJS lowers the opacity of a page or element as the date gets closer, until nothing is left to see or click.
  actions:
    - theme: brand
      text: Get started
      link: /guide/installation
    - theme: alt
      text: View on GitHub
      link: https://github.com/kiron0/vanisher

features:
  - title: One element or the whole page
    details: Pass a CSS selector or a DOM element. Leave it out to fade the entire body.
  - title: On time
    details: The callback runs once, at the deadline, whatever update interval you choose.
  - title: Remembers its progress
    details: Set a start date and the fade continues across page loads instead of starting over.
  - title: React and Next.js
    details: Wrapper components for both, with a fallback to show once the deadline is reached.
  - title: Works from a script tag
    details: Add a data-deadline attribute. No build step and no JavaScript to write.
  - title: No dependencies
    details: Written in TypeScript, with types included. React is needed only for the wrappers.
---

## Quick Examples

::: code-group

```javascript [JavaScript]
import { createVanisher } from "vanisher";

createVanisher({
  deadline: "2030-12-31T23:59:59Z",
  targetElement: "#invoice",
});
```

```jsx [React]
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

```jsx [Next.js]
import { VanisherNextWrapper } from "vanisher/next";

export default function Page() {
  return (
    <VanisherNextWrapper
      deadline="2030-12-31T23:59:59Z"
      fallback={<p>This invoice is overdue</p>}
    >
      <h1>Invoice 0142</h1>
    </VanisherNextWrapper>
  );
}
```

```html [Script tag]
<script
  src="https://unpkg.com/vanisher@1.1.0/dist/index.js"
  data-deadline="2030-12-31T23:59:59Z"
  data-target="#invoice"
></script>
```

:::

## Use Cases

- **Unpaid invoices:** fade a client's site until the payment arrives
- **Limited offers:** let a promotion disappear as it runs out
- **Event pages:** fade registration as the closing date approaches
- **Trials:** show that access is ending before it does
- **Seasonal content:** remove a banner without a deploy

VanisherJS changes how content looks, not who can read it. The content stays in the page source, so [enforce access on your server](/guide/configuration#security).
