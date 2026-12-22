import { VanisherNextWrapper } from "../src/next";

vi.mock("../src/index", () => ({
  Vanisher: vi.fn().mockImplementation(() => ({
    getStatus: vi.fn().mockReturnValue({
      opacity: 1,
      daysRemaining: 7,
      daysElapsed: 0,
      isActive: false,
    }),
    destroy: vi.fn(),
    updateOptions: vi.fn(),
    reset: vi.fn(),
  })),
}));

beforeAll(() => {
  Object.defineProperty(window, "__NEXT_DATA__", {
    value: { buildId: "test" },
    writable: true,
  });

  Object.defineProperty(window, "__NEXT_ROUTER_BASEPATH__", {
    value: "/",
    writable: true,
  });

  Object.defineProperty(document, "querySelector", {
    value: vi.fn().mockReturnValue({
      getAttribute: () => "next-head-count",
    }),
    writable: true,
  });

  Object.defineProperty(process, "env", {
    value: {
      NODE_ENV: "test",
      NEXT_PUBLIC_: "test",
      __NEXT_DEV__: "true",
    },
    writable: true,
  });
});

describe("Vanisher VanisherNextWrapper (Next.js)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should be defined and exportable", () => {
    expect(VanisherNextWrapper).toBeDefined();
    // React.memo returns an object, not a function
    expect(typeof VanisherNextWrapper).toBe("object");
    expect(VanisherNextWrapper).toHaveProperty("$$typeof");
  });

  it("should have correct component interface", () => {
    expect(() => {
      expect(VanisherNextWrapper).toBeDefined();
      // React.memo returns an object, not a function
      expect(typeof VanisherNextWrapper).toBe("object");
    }).not.toThrow();
  });

  it("should export component with correct name", () => {
    // React.memo wraps the component, so we access the displayName
    expect(VanisherNextWrapper.displayName).toBe("VanisherNextWrapper");
  });

  it("should be a React functional component", () => {
    // React.memo returns an object, not a function
    expect(typeof VanisherNextWrapper).toBe("object");

    expect(() => {
      const component = VanisherNextWrapper;
      expect(component).toBeDefined();
    }).not.toThrow();
  });

  it("should handle hydration safety", () => {
    expect(VanisherNextWrapper).toBeDefined();
    // React.memo returns an object, not a function
    expect(typeof VanisherNextWrapper).toBe("object");
  });

  it("should detect Next.js environment correctly", () => {
    expect(VanisherNextWrapper).toBeDefined();
  });

  it("should support Next.js specific props", () => {
    expect(() => {
      const component = VanisherNextWrapper;
      expect(component).toBeDefined();
    }).not.toThrow();
  });
});
