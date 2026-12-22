# React Component

`VanisherReactWrapper` fades everything you put inside it.

```jsx
import { VanisherReactWrapper } from "vanisher/react";

export function Offer() {
  return (
    <VanisherReactWrapper
      startDate="2030-12-01T00:00:00Z"
      deadline="2030-12-31T23:59:59Z"
      fallback={<p>This offer has ended</p>}
    >
      <h2>Summer sale</h2>
    </VanisherReactWrapper>
  );
}
```

## Props

Only `deadline` is required.

| Prop                | What it does                                    | If you leave it out              |
| ------------------- | ----------------------------------------------- | -------------------------------- |
| `deadline`          | When the content is gone                        | Required                         |
| `startDate`         | When the fade begins                            | When the component first appears |
| `children`          | The content that fades                          | Nothing                          |
| `fallback`          | What to show instead, once the deadline arrives | An empty space                   |
| `onDeadlineReached` | Runs your code at the deadline                  | Nothing runs                     |
| `updateIntervalMs`  | How often the opacity is updated                | Chosen for you                   |
| `fadeDurationMs`    | How smooth each update looks                    | `300`                            |
| `className`         | CSS class for the wrapper `<div>`               | None                             |
| `style`             | Inline styles for the wrapper `<div>`           | None                             |

[Options](/guide/configuration) explains each one in detail.

## Good to know

- Your content is wrapped in a `<div>`.
- When your app re-renders, the fade continues. It does not start again.
- `onDeadlineReached` runs once per deadline. You can set state in it.
- If the date is invalid, the content stays visible and the error is logged in the console.
- Using Next.js? Use the [Next.js component](/api/next) instead.

[See React examples](/examples/react)
