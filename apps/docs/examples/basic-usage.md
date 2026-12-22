# Complete Page

A full HTML page that fades over 20 seconds. Save it as `demo.html` and open it in your browser.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>VanisherJS demo</title>
  </head>
  <body>
    <main id="offer">
      <h1>Summer sale</h1>
      <p>20% off all plans</p>
    </main>

    <p id="status"></p>
    <button id="more-time">Add 10 seconds</button>

    <script src="https://unpkg.com/vanisher@1.1.0/dist/index.js"></script>
    <script>
      const status = document.querySelector("#status");

      const vanisher = createVanisher({
        targetElement: "#offer",
        startDate: Date.now(),
        deadline: Date.now() + 20_000,
      });

      setInterval(() => {
        const { opacity, isActive } = vanisher.getStatus();
        status.textContent = isActive
          ? `${Math.round(opacity * 100)}% visible`
          : "The offer has ended";
      }, 200);

      document.querySelector("#more-time").addEventListener("click", () => {
        const deadline = vanisher.getDeadlineDate().getTime();
        vanisher.updateOptions({ deadline: deadline + 10_000 });
      });
    </script>
  </body>
</html>
```

## What each part does

- `targetElement` is the part that fades. The status text and button are outside it, so they stay visible.
- `getStatus()` tells you how visible the offer is right now.
- `updateOptions()` moves the deadline. The offer becomes more visible again.

## Next steps

- [Use real dates](/guide/quick-start#_3-set-the-real-dates)
- [Do it without JavaScript](/examples/script-tag-demo)
