# Options

Only `deadline` is required.

| Option                                    | What it does                     | If you leave it out |
| ----------------------------------------- | -------------------------------- | ------------------- |
| [`deadline`](#deadline)                   | When the content is gone         | Required            |
| [`startDate`](#startdate)                 | When the fade begins             | When the page loads |
| [`targetElement`](#targetelement)         | What fades                       | The whole page      |
| [`onDeadlineReached`](#ondeadlinereached) | Runs your code at the deadline   | Nothing runs        |
| [`updateIntervalMs`](#updateintervalms)   | How often the opacity is updated | Chosen for you      |
| [`fadeDurationMs`](#fadedurationms)       | How smooth each update looks     | `300`               |

The [React](/api/react) and [Next.js](/api/next) components take the same options as props, except `targetElement`.

## deadline

The moment the content is fully gone.

```javascript
createVanisher({
  deadline: "2030-12-31T23:59:59Z",
});
```

See [Dates and time zones](/guide/deadlines) for every format you can use.

## startDate

The moment the fade begins. Use it on any real page, so that a reload does not start the fade again.

```javascript
createVanisher({
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
});
```

## targetElement

The part of the page that fades. Use a CSS selector or an element:

```javascript
createVanisher({
  targetElement: "#offer",
  deadline: "2030-12-31T23:59:59Z",
});
```

```javascript
createVanisher({
  targetElement: document.getElementById("offer"),
  deadline: "2030-12-31T23:59:59Z",
});
```

If a selector matches several elements, only the first one fades. To fade more, see [Several elements](/examples/advanced#several-elements).

## onDeadlineReached

Your own code, run once when the deadline arrives. If the deadline has already passed, it runs when the page loads.

```javascript
createVanisher({
  targetElement: "#offer",
  deadline: "2030-12-31T23:59:59Z",
  onDeadlineReached: () => {
    window.location.href = "/offer-ended";
  },
});
```

It runs in every visitor's browser, on every visit after the deadline. Do not use it to send emails or charge fees.

## updateIntervalMs

How often the opacity is updated, in milliseconds. Most pages don't need this.

```javascript
createVanisher({
  deadline: "2030-12-31T23:59:59Z",
  updateIntervalMs: 60_000,
});
```

| Time     | Value       |
| -------- | ----------- |
| 1 second | `1_000`     |
| 1 minute | `60_000`    |
| 1 hour   | `3_600_000` |

The default is one hour, or 1% of the total time if that is shorter. The deadline is always on time, whatever you choose.

## fadeDurationMs

How long each small change in opacity takes, in milliseconds. This is not the length of the whole fade, which is set by `startDate` and `deadline`.

```javascript
createVanisher({
  deadline: "2030-12-31T23:59:59Z",
  fadeDurationMs: 1_000,
});
```

Use `0` for no animation. If the element already has its own inline `transition`, VanisherJS keeps it.

## Change options later

`createVanisher` returns an object you can use to change things:

```javascript
const vanisher = createVanisher({
  targetElement: "#offer",
  deadline: "2030-12-31T23:59:59Z",
});

vanisher.updateOptions({ deadline: "2031-01-15T23:59:59Z" });
```

See [JavaScript API](/api/core-api) for everything it can do.

## Security

VanisherJS only changes how the page looks. A visitor can still:

- read the content in the page source
- turn the effect off with browser tools
- change the clock on their device

If someone must not see something after a date, check the date on your server and don't send the content.
