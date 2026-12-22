import { isProduction } from "./env";

const shownWarnings = new Set<string>();

const warnOnce = (message: string): void => {
  if (isProduction() || shownWarnings.has(message)) return;

  shownWarnings.add(message);
  console.warn(message);
};

const clearWarnings = (): void => {
  shownWarnings.clear();
};

export { clearWarnings, warnOnce };
