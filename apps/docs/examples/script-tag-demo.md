# Script Tag

Add VanisherJS to any website with one line of HTML. This also works in site builders that let you add custom HTML.

## Fade one part of the page

```html
<div id="offer">
  <h2>Summer sale</h2>
</div>

<script
  src="https://unpkg.com/vanisher@1.1.0/dist/index.js"
  data-target="#offer"
  data-start-date="2030-12-01T00:00:00Z"
  data-deadline="2030-12-31T23:59:59Z"
></script>
```

| Attribute         | What to write                                                        |
| ----------------- | -------------------------------------------------------------------- |
| `data-deadline`   | When the content is gone                                             |
| `data-start-date` | When the fade begins. Without it, every reload starts the fade again |
| `data-target`     | What fades, as a CSS selector                                        |

## Fade the whole page

Leave out `data-target`:

```html
<script
  src="https://unpkg.com/vanisher@1.1.0/dist/index.js"
  data-start-date="2030-12-01T00:00:00Z"
  data-deadline="2030-12-31T23:59:59Z"
></script>
```

::: warning Check the date twice
If `data-deadline` is in the past, the whole page is invisible as soon as it loads.
:::

## Use it with your own JavaScript

Leave out all the `data-` attributes and call `createVanisher` yourself. Put this at the end of `<body>`:

```html
<script src="https://unpkg.com/vanisher@1.1.0/dist/index.js"></script>
<script>
  createVanisher({
    targetElement: "#offer",
    startDate: "2030-12-01T00:00:00Z",
    deadline: "2030-12-31T23:59:59Z",
    onDeadlineReached: () => {
      document.querySelector("#offer-ended").hidden = false;
    },
  });
</script>
```

## Host the file yourself

Download [index.js](https://unpkg.com/vanisher@1.1.0/dist/index.js), put it on your site, and change `src` to its address:

```html
<script src="/js/vanisher.js" data-deadline="2030-12-31T23:59:59Z"></script>
```

## Something not working?

See [Troubleshooting](/guide/troubleshooting).
