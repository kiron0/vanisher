# How It Works

You don't need this page to use VanisherJS. Read it if you want to know what happens behind the scenes.

## From time to opacity

VanisherJS compares the time that is left with the total time:

```
opacity = time left ÷ total time
```

For a fade that lasts 30 days:

| Time left | Opacity | What visitors see |
| --------- | ------- | ----------------- |
| 30 days   | 1.00    | Fully visible     |
| 15 days   | 0.50    | Half faded        |
| 3 days    | 0.10    | Almost gone       |
| 0 days    | 0.00    | Nothing           |

The total time runs from `startDate` to `deadline`. Without `startDate`, it runs from the moment the page loaded.

## When it updates

The opacity is updated once an hour. If the whole fade is shorter than 100 hours, it is updated more often, about 100 times in total. You can change this with [`updateIntervalMs`](/guide/configuration#updateintervalms).

It also updates:

- exactly at the deadline, whatever the interval
- when a visitor comes back to the browser tab

## What happens at the deadline

1. The opacity becomes 0.
2. The element can't be clicked, selected, or reached with the keyboard.
3. Your `onDeadlineReached` code runs once.
4. All timers stop.

The element is still in the page and keeps its space. To remove it, hide it in `onDeadlineReached`.

## Stopping early

`destroy()` stops everything and gives the element back the styles it had before.
