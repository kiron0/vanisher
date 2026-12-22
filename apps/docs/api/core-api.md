# JavaScript API

Everything you can do with `createVanisher`.

## Create a fade

```javascript
import { createVanisher } from "vanisher";

const vanisher = createVanisher({
  targetElement: "#offer",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
});
```

It takes these [options](/guide/configuration) and returns an object with the methods below. `new Vanisher(options)` does the same.

| Method                                    | What it does                             |
| ----------------------------------------- | ---------------------------------------- |
| [`getStatus()`](#getstatus)               | Tells you how far the fade is            |
| [`getDaysRemaining()`](#getdaysremaining) | Returns the full days left               |
| [`getDeadlineDate()`](#getdeadlinedate)   | Returns the deadline                     |
| [`updateOptions()`](#updateoptions)       | Changes the deadline or any other option |
| [`reset()`](#reset)                       | Starts the fade again from now           |
| [`destroy()`](#destroy)                   | Stops and restores the element           |

## getStatus()

```javascript
const status = vanisher.getStatus();
```

| Field            | Example | Meaning                              |
| ---------------- | ------- | ------------------------------------ |
| `opacity`        | `0.5`   | From 1 (visible) to 0 (gone)         |
| `daysRemaining`  | `15`    | Full days left                       |
| `hoursRemaining` | `6`     | Hours left on top of the full days   |
| `isActive`       | `true`  | `false` once the deadline has passed |

In this example, 15 days and 6 hours are left.

## getDaysRemaining()

```javascript
vanisher.getDaysRemaining();
```

Returns `0` when less than a full day is left.

## getDeadlineDate()

```javascript
vanisher.getDeadlineDate().toLocaleDateString();
```

Returns a `Date`. Changing it does not move the deadline. Use `updateOptions` for that.

## updateOptions()

Pass only what you want to change:

```javascript
vanisher.updateOptions({ deadline: "2031-01-15T23:59:59Z" });
```

If you didn't set a `startDate`, a new deadline starts the fade again from now.

## reset()

```javascript
vanisher.reset();
```

Makes the element fully visible and starts the fade from now. If you set a `startDate`, the fade continues from that date instead.

## destroy()

```javascript
vanisher.destroy();
```

Stops the fade and gives the element back its original styles. Call it when you remove the element or no longer need the fade, for example after a payment.

## Script tag attributes

| Attribute         | Same as         |
| ----------------- | --------------- |
| `data-deadline`   | `deadline`      |
| `data-start-date` | `startDate`     |
| `data-target`     | `targetElement` |

See [Script tag](/examples/script-tag-demo) for an example.
