import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setupTests.ts"],
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      reporter: ["text", "lcov"],
    },
  },
});
