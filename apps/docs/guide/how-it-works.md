# How It Works

Understanding how VanisherJS works internally will help you make the most of its features and troubleshoot any issues.

## Core Architecture

VanisherJS is built around a simple but powerful concept: **time-based opacity calculation**. The library continuously calculates how much time remains until a deadline and applies the appropriate opacity to target elements.

## Internal Workflow

### 1. Initialization Phase

```javascript
const vanisher = createVanisher({
  deadline: "2030-12-31T23:59:59",
  targetElement: "#my-content",
});
```

**What happens:**

- Validates the deadline date
- Finds the target element in the DOM
- Sets up CSS transitions for smooth opacity changes
- Initializes the internal timer system
- Applies the initial opacity

### 2. Time Calculation

The library calculates time remaining using this formula:

```javascript
const timeDiff = deadlineDate.getTime() - currentDate.getTime();
const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
```

**Key points:**

- Uses JavaScript's `Date.getTime()` for precise calculations
- Calculates both days and hours remaining
- Handles timezone differences automatically
- Updates calculations in real-time

### 3. Opacity Computation

Opacity is calculated as a ratio of remaining time to total period:

```javascript
const totalPeriod = deadlineDate.getTime() - initializedAt.getTime();
const opacity = Math.max(0, Math.min(1, timeRemaining / totalPeriod));
```

**How it works:**

- Total period is from `startDate` to the deadline, or from initialization when `startDate` is not set
- Without `startDate`, every page load starts again at full opacity
- Current opacity = remaining time / total period
- Clamped between 0 and 1 for valid CSS values
- Smooth linear progression from 1 to 0

### 4. CSS Application

Opacity changes are applied using CSS transitions:

```javascript
// Set up transition
element.style.transition = `opacity ${fadeDurationMs}ms ease-in-out`;

// Apply opacity
element.style.opacity = opacity.toString();
```

**Benefits:**

- Hardware-accelerated animations
- Smooth, professional appearance
- Configurable duration and easing
- Pointer, selection, and keyboard interaction disabled (`inert`) when the deadline is reached

### 5. Update Cycle

The library schedules one timer at a time and re-evaluates the opacity on each tick:

```javascript
const delay = Math.min(updateInterval, timeUntilDeadline);
setTimeout(() => refresh(), delay);
```

**Default behavior:**

- Updates every hour, or every 1% of the total period when that is shorter
- Never sleeps past the deadline, so `onDeadlineReached` fires on time
- Re-evaluates immediately when a suspended tab becomes visible again
- Stops completely once the deadline is reached

## Performance Optimizations

### Change Detection

The DOM is only written when the opacity moved by more than `0.01`, so frequent intervals stay cheap.

### Memory Management

`destroy()` stops the timer, removes the event listener, and restores the inline styles the element had before VanisherJS touched it.

## Error Handling

### Deadline Validation

Invalid dates are caught early:

```javascript
private validateDeadlineDate(deadline: Date): void {
  if (isNaN(deadline.getTime())) {
    throw new Error(
      "Invalid deadline date provided. Please provide a valid Date object or date string."
    );
  }
}
```

**Validation checks:**

- Ensures date is parseable
- Catches invalid date strings
- Provides helpful error messages
- Prevents runtime failures

### Element Fallbacks

Missing elements are handled gracefully:

**Fallback strategy:**

- Defaults to `document.body` only when `targetElement` is omitted
- A `null` element logs a warning and never falls back to the whole page
- Handles both CSS selectors and DOM elements
- Graceful degradation for missing elements
- Console warnings for debugging

## Browser Compatibility

### CSS Transitions

VanisherJS automatically sets up CSS transitions:

```javascript
if (!this.targetElement.style.transition) {
  this.targetElement.style.transition = `opacity ${this.options.fadeDurationMs}ms ease-in-out`;
}
```

**Compatibility:**

- Works in all modern browsers
- Graceful fallback for older browsers
- Configurable transition duration
- Smooth opacity changes

### JavaScript APIs

Uses standard web APIs for maximum compatibility:

- `Date` object for time calculations
- `setTimeout` for updates
- `querySelector` for element selection

## Next Steps

- [Configuration](/guide/configuration) - Customize behavior options
- [Deadlines](/guide/deadlines) - Understand deadline formats
- [API Reference](/api/core-api) - Complete method documentation
- [Examples](/examples/overview) - See the concepts in action
