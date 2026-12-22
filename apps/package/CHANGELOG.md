# Changelog

Notable changes follow [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/).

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
- The npm package is about 40% smaller and includes the license.
