# More Examples

Solutions for common situations, using the [JavaScript API](/api/core-api).

## After a payment

Stop the fade and bring the content back:

```javascript
const vanisher = createVanisher({
  targetElement: "#site",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
});

function onInvoicePaid() {
  vanisher.destroy();
}
```

This only changes the current page. On the next visit, don't start the fade for a paid invoice.

## Give more time

Move the deadline by 7 days:

```javascript
const deadline = vanisher.getDeadlineDate();
deadline.setDate(deadline.getDate() + 7);

vanisher.updateOptions({ deadline });
```

## Countdown

Show the time that is left. Keep the text outside the element that fades:

```html
<div id="offer">Summer sale</div>
<p id="time-left"></p>
```

```javascript
const timeLeft = document.querySelector("#time-left");

const vanisher = createVanisher({
  targetElement: "#offer",
  startDate: "2030-12-01T00:00:00Z",
  deadline: "2030-12-31T23:59:59Z",
});

function showTimeLeft() {
  const { daysRemaining, hoursRemaining, isActive } = vanisher.getStatus();

  timeLeft.textContent = isActive
    ? `${daysRemaining} days and ${hoursRemaining} hours left`
    : "This offer has ended";
}

showTimeLeft();
setInterval(showTimeLeft, 60_000);
```

## Several elements

`targetElement` fades one element, so create one fade for each:

```javascript
document.querySelectorAll(".offer").forEach((offer) => {
  createVanisher({
    targetElement: offer,
    startDate: offer.dataset.start,
    deadline: offer.dataset.end,
  });
});
```

```html
<div
  class="offer"
  data-start="2030-12-01T00:00:00Z"
  data-end="2030-12-31T23:59:59Z"
>
  Summer sale
</div>
```

## Vue, Svelte, and other frameworks

Start the fade when the component appears and stop it when it goes away. In Vue:

```vue
<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { createVanisher } from "vanisher";

const offer = ref(null);
let vanisher;

onMounted(() => {
  vanisher = createVanisher({
    targetElement: offer.value,
    startDate: "2030-12-01T00:00:00Z",
    deadline: "2030-12-31T23:59:59Z",
  });
});

onUnmounted(() => vanisher.destroy());
</script>

<template>
  <div ref="offer">Summer sale</div>
</template>
```
