# TypeScript Types

The types come with the package. You can import them like this:

```typescript
import type {
  VanisherOptions,
  VanisherResult,
  VanisherWrapperProps,
} from "vanisher";
```

## VanisherOptions

What you pass to `createVanisher`. See [Options](/guide/configuration).

```typescript
interface VanisherOptions {
  deadline: Date | string | number;
  startDate?: Date | string | number;
  targetElement?: string | HTMLElement;
  onDeadlineReached?: () => void;
  updateIntervalMs?: number;
  fadeDurationMs?: number;
}
```

## VanisherResult

What [`getStatus()`](/api/core-api#getstatus) returns.

```typescript
interface VanisherResult {
  opacity: number;
  daysRemaining: number;
  hoursRemaining: number;
  isActive: boolean;
}
```

## VanisherWrapperProps

The props of the React and Next.js components.

```typescript
interface VanisherWrapperProps extends Omit<VanisherOptions, "targetElement"> {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  fallback?: React.ReactNode;
}
```

## Elements that may be missing

`document.getElementById` can return `null`, so TypeScript asks you to check first:

```typescript
const offer = document.getElementById("offer");

if (offer) {
  createVanisher({ targetElement: offer, deadline: "2030-12-31T23:59:59Z" });
}
```

Or pass the selector `"#offer"`, which needs no check.
