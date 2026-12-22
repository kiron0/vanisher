# Dates and Time Zones

How to write `deadline` and `startDate` so that they mean the same thing for every visitor.

## The short version

Write dates like this, with a `Z` at the end:

```javascript
deadline: "2030-12-31T23:59:59Z";
```

That is 31 December 2030, 23:59:59 in UTC. It is the same moment everywhere in the world.

## Use your own time zone

Replace the `Z` with your offset from UTC:

```javascript
deadline: "2030-12-31T23:59:59+06:00"; // Dhaka
deadline: "2030-12-31T23:59:59-05:00"; // New York, winter time
```

## What happens without a time zone

| You write                | It means                                         |
| ------------------------ | ------------------------------------------------ |
| `"2030-12-31T23:59:59Z"` | The same moment for everyone                     |
| `"2030-12-31T23:59:59"`  | 23:59:59 on each visitor's own clock             |
| `"2030-12-31"`           | The **start** of 31 December in UTC, not the end |

## Other formats

You can also use a `Date` or a number of milliseconds, like the one from `Date.now()`:

```javascript
deadline: new Date("2030-12-31T23:59:59Z");
deadline: Date.now() + 10_000; // 10 seconds from now
```

Avoid formats like `"31/12/2030"` or `"Dec 31, 2030"`. Browsers may read them differently, or not at all.

## Deadlines in the past

The content is hidden as soon as the page loads, and `onDeadlineReached` runs right away.

## Invalid dates

`createVanisher` stops with this error:

```
Invalid deadline date provided. Please provide a valid Date object or date string.
```

If the date comes from a user or an API, catch the error so the rest of your page keeps working:

```javascript
try {
  createVanisher({ targetElement: "#offer", deadline: offer.endsAt });
} catch (error) {
  console.error(error);
}
```

The React and Next.js components don't stop with an error. They log it in the console and keep the content visible.

## Common deadlines

30 days after an invoice was sent:

```javascript
const sent = new Date("2030-12-01T00:00:00Z");
const deadline = new Date(sent);
deadline.setUTCDate(deadline.getUTCDate() + 30);

createVanisher({ targetElement: "#invoice", startDate: sent, deadline });
```

The end of this month, in the visitor's time zone:

```javascript
const now = new Date();

createVanisher({
  targetElement: "#offer",
  startDate: new Date(now.getFullYear(), now.getMonth(), 1),
  deadline: new Date(now.getFullYear(), now.getMonth() + 1, 1),
});
```
