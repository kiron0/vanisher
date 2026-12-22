// Setup file for tests
// This file runs before each test file
import { clearWarningRegistry } from "../src/utils/warnings";
import { resetCache } from "../src/utils/env";

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  // Uncomment to suppress console.log in tests
  // log: vi.fn(),
  // warn: vi.fn(),
  // error: vi.fn(),
};

// Mock Date.now() for consistent testing - but allow override in individual tests
// const mockDate = new Date("2024-01-15T12:00:00Z");
// vi.spyOn(Date, "now").mockImplementation(() => mockDate.getTime());

// Mock performance.now() if needed
if (typeof performance !== "undefined") {
  vi.spyOn(performance, "now").mockImplementation(() => Date.now());
}

// Mock window properties for environment detection
Object.defineProperty(window, "__NEXT_DATA__", {
  value: undefined,
  writable: true,
});

Object.defineProperty(window, "__NEXT_ROUTER_BASEPATH__", {
  value: undefined,
  writable: true,
});

// Mock document.querySelector for environment detection
Object.defineProperty(document, "querySelector", {
  value: vi.fn().mockReturnValue(null),
  writable: true,
});

// Mock process.env for environment detection
Object.defineProperty(process, "env", {
  value: {
    NODE_ENV: "test",
    NEXT_PUBLIC_: undefined,
    __NEXT_DEV__: undefined,
  },
  writable: true,
});

// Reset environment detection cache before each test
beforeEach(() => {
  // Reset cache for environment detection
  vi.clearAllMocks();

  // Clear any warning registry
  clearWarningRegistry();

  // Reset environment detection cache
  resetCache();
});
