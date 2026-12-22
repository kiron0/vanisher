# Changelog

Notable changes follow [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/). Release dates use Dhaka time (UTC+6).

## [1.1.0] - 2026-12-22

### Upgrade notes

- `<script data-deadline>` now works when the script loads normally. Before, it only worked with `defer`. Remove any outdated `data-deadline` before upgrading, or the page will vanish.
- Importing `vanisher` as a module no longer sets `window.Vanisher` or `window.createVanisher`. The script tag build still does.
- `fallback` now replaces `children` once the deadline is reached.
- `targetElement: null` now logs a warning. Before, it faded the whole page.

### Added

- `startDate` option and `data-start-date` attribute, so the fade keeps its progress across page loads.
- `data-target` attribute, so the script tag can fade one element instead of the whole page.
- Numeric timestamps for `deadline`.
- `"use client"` in the React and Next.js builds, so they can be rendered from Server Components.
- Type declarations for CommonJS consumers.

### Fixed

- React and Next.js wrappers no longer crash on React 17 and 18.
- Re-rendering a parent component no longer restarts the fade.
- `onDeadlineReached` runs once per deadline, on time. Setting state inside it no longer causes an infinite loop.
- `VanisherNextWrapper` no longer crashes when Next.js is not detected.
- Short deadlines fade gradually with the default interval.
- Intervals longer than 24.8 days, including `Infinity`, no longer trigger constant updates.
- `isActive` stays `true` during the final hour.
- `destroy()` restores the element's original inline styles.
- Changing `targetElement` restores the previous element and updates the new one immediately.
- Expired content can no longer be reached with the keyboard.
- The fade catches up when a suspended tab becomes visible.

### Changed

- `react` and `react-dom` are optional peer dependencies.
- The notice for using `vanisher/react` in Next.js appears only during development. Console warnings are one line and appear once.
- The npm package is about 40% smaller and includes the license, which was missing since 1.0.2.

## [1.0.5] - 2025-09-01

### Added

- The peer dependency range accepts React 17.

### Changed

- Using `vanisher/react` in Next.js now shows a notice on the page that explains how to fix the import. Before, it rendered `fallback`.
- Using a component in the wrong framework no longer throws an error in production or opens an alert during development. It logs to the console instead.

### Fixed

- `require("vanisher")`, `require("vanisher/react")`, and `require("vanisher/next")` now work. They returned an empty object before.
- The type declarations for `vanisher/next` no longer depend on separate files.

## [1.0.4] - 2025-08-30

### Fixed

- The opacity now always reaches 0 at the deadline. Small final steps could be skipped before.
- The React and Next.js components hide their content right away and call `onDeadlineReached` when the deadline has already passed.
- Changing the deadline with `updateOptions` restarts the updates, so a finished fade can start again.
- The type declarations for `vanisher/next`, which were missing in 1.0.3, are back.

## [1.0.3] - 2025-08-30

### Changed

- Removed build files that were published by mistake in 1.0.2.

### Known issues

- The type declarations for `vanisher/next` are missing. Use 1.0.4 or newer.

## [1.0.2] - 2025-08-30

### Added

- Documentation site at [vanisher.js.org](https://vanisher.js.org).

### Changed

- The React and Next.js components are memoized, and opacity updates do less work.
- The README is shorter and links to the documentation site.

### Fixed

- `data-deadline` works again on script tags with `defer`. Normal script tags are fixed in 1.1.0.
- Changing `targetElement` with `updateOptions` also sets the fade transition on the new element.

## [1.0.1] - 2025-08-22

### Breaking

- `VanisherWrapper` is now `VanisherReactWrapper` in `vanisher/react` and `VanisherNextWrapper` in `vanisher/next`.

### Added

- `fadeDurationMs` option to set the length of each opacity change.
- `hoursRemaining` in the result of `getStatus()`.
- `fallback` prop for the React and Next.js components.
- A console warning when the target element is not found.

### Changed

- Opacity follows the exact time left. Before, it changed once per full day.
- The default update interval is 1 hour instead of 1 day.

### Fixed

- Elements can no longer be clicked or selected once they have faded out.
- `destroy()` and `reset()` clear the styles that were added.

### Known issues

- `data-deadline` stopped working on script tags. It was fixed for `defer` in 1.0.2 and for all script tags in 1.1.0.

## [1.0.0] - 2025-08-22

First release.

- Fade a page or element out by a deadline with `createVanisher` or the `Vanisher` class.
- `targetElement`, `onDeadlineReached`, and `updateIntervalMs` options.
- `getStatus()`, `getDaysRemaining()`, `getDeadlineDate()`, `updateOptions()`, `reset()`, and `destroy()` methods.
- React component in `vanisher/react` and Next.js component in `vanisher/next`.
- Script tag build with a `data-deadline` attribute.
- TypeScript types.

### Known issues

- `require()` returns an empty object. Fixed in 1.0.5.

[1.1.0]: https://www.npmjs.com/package/vanisher/v/1.1.0
[1.0.5]: https://www.npmjs.com/package/vanisher/v/1.0.5
[1.0.4]: https://www.npmjs.com/package/vanisher/v/1.0.4
[1.0.3]: https://www.npmjs.com/package/vanisher/v/1.0.3
[1.0.2]: https://www.npmjs.com/package/vanisher/v/1.0.2
[1.0.1]: https://www.npmjs.com/package/vanisher/v/1.0.1
[1.0.0]: https://www.npmjs.com/package/vanisher/v/1.0.0
