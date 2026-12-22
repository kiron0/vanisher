# Installation

There are two ways to add VanisherJS. Pick the one that matches your project.

## With a package manager

Use this if your project has a `package.json` file.

::: code-group

```bash [npm]
npm install vanisher
```

```bash [yarn]
yarn add vanisher
```

```bash [pnpm]
pnpm add vanisher
```

```bash [bun]
bun add vanisher
```

:::

Then import the part you need:

| Your project | Import                                                  |
| ------------ | ------------------------------------------------------- |
| JavaScript   | `import { createVanisher } from "vanisher"`             |
| React        | `import { VanisherReactWrapper } from "vanisher/react"` |
| Next.js      | `import { VanisherNextWrapper } from "vanisher/next"`   |

`require("vanisher")` works too. TypeScript types are included.

## With a script tag

Use this for a plain HTML page. There is nothing to install.

```html
<script src="https://unpkg.com/vanisher@1.1.0/dist/index.js"></script>
```

See [Script tag](/examples/script-tag-demo) for what to do next.

::: tip Keep the version number
With `vanisher@1.1.0`, your page keeps working the same way when a new version comes out.
:::

## Requirements

- React 17 or newer, only if you use the React or Next.js component
- Chrome 102, Edge 102, Safari 15.5, Firefox 112, or newer

In older browsers the content still fades and cannot be clicked with a mouse, but it may still be reachable with the keyboard after the deadline.

## Next step

[Fade your first element](/guide/quick-start)
