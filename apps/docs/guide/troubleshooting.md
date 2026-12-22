# Troubleshooting

Find what you see below. To check your setup quickly, set `deadline: Date.now() + 10_000` and watch for 10 seconds.

## Nothing fades

**The deadline is far away.** With 30 days left, the first change takes hours. Test with a 10-second deadline.

**The element was not found.** The console shows `Vanisher: Target element not found`. Check the selector, and run your code after the element is on the page. With a script tag, put your code at the end of `<body>`.

## The fade starts again after a reload

Add [`startDate`](/guide/configuration#startdate). Without it, the fade begins when the page loads.

## The content disappeared right away

The deadline is in the past. Two common reasons:

- The year is wrong or out of date.
- The date has no time. `"2030-12-31"` means the start of that day in UTC. Use `"2030-12-31T23:59:59Z"`.

## My message is invisible too

Everything inside a faded element fades with it. If the whole page fades, a message inside `<body>` is also invisible.

Fade one part of the page, and put the message outside it:

```html
<main id="content">Your page</main>
<p id="expired" hidden>This page has expired</p>
```

```javascript
createVanisher({
  targetElement: "#content",
  deadline: "2030-12-31T23:59:59Z",
  onDeadlineReached: () => {
    document.querySelector("#expired").hidden = false;
  },
});
```

In React and Next.js, use the `fallback` prop.

## There is an empty space after the deadline

The element is invisible but keeps its place. Hide it when the deadline arrives:

```javascript
createVanisher({
  targetElement: "#offer",
  deadline: "2030-12-31T23:59:59Z",
  onDeadlineReached: () => {
    document.querySelector("#offer").hidden = true;
  },
});
```

## "Incompatible component detected"

You are using `vanisher/react` in a Next.js app. Change the import and the component name:

```javascript
import { VanisherNextWrapper } from "vanisher/next";
```

This notice only shows during development. Your visitors never see it.

## "vanisher/next is used outside Next.js"

You are using `vanisher/next` outside Next.js. It still works, but this is the right import:

```javascript
import { VanisherReactWrapper } from "vanisher/react";
```

## Still stuck?

[Open an issue on GitHub](https://github.com/kiron0/vanisher/issues) with your code and what you expected to happen.
