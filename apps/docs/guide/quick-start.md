# Quick Start

Fade your first element in three steps. This page uses JavaScript. For other setups, see [React](/examples/react), [Next.js](/examples/next), or [Script tag](/examples/script-tag-demo).

## 1. Pick what should fade

Give the element an `id`:

```html
<div id="offer">
  <h2>Summer sale</h2>
  <p>20% off all plans</p>
</div>
```

## 2. Try it with a short deadline

Set the deadline 10 seconds from now, so you can watch it work:

```javascript
import { createVanisher } from "vanisher";

createVanisher({
  targetElement: "#offer",
  deadline: Date.now() + 10_000,
});
```

Open the page. The offer fades away over 10 seconds.

Run this code after the element is on the page. If nothing happens, see [Troubleshooting](/guide/troubleshooting#nothing-fades).

## 3. Set the real dates

Replace the test deadline with your own dates:

```javascript
createVanisher({
  targetElement: "#offer",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
});
```

- `startDate` is when the fade begins. The content is fully visible until then.
- `deadline` is when the content is gone.

::: warning Do not skip startDate
Without `startDate`, the fade begins each time the page loads. A visitor who reloads the page sees it fully visible again.
:::

## Do something at the deadline

Add `onDeadlineReached` to run your own code when time is up:

```javascript
createVanisher({
  targetElement: "#offer",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
  onDeadlineReached: () => {
    document.querySelector("#offer-ended").hidden = false;
  },
});
```

If the deadline has already passed when the page loads, the code runs right away.

## Next steps

- [All options](/guide/configuration)
- [How to write dates](/guide/deadlines)
- [Examples to copy](/examples/overview)
