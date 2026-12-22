import * as React from "react";
import { act } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import type { VanisherWrapperProps } from "../src/index";
import { VanisherNextWrapper } from "../src/next";
import { VanisherReactWrapper } from "../src/react";

const DAY = 86_400_000;
const PAST = "2020-01-01T00:00:00Z";
const START = new Date("2026-01-01T00:00:00Z");

const fromNow = (ms: number) => new Date(Date.now() + ms);

describe.each([
  ["VanisherReactWrapper", VanisherReactWrapper],
  ["VanisherNextWrapper", VanisherNextWrapper],
])("%s rendering", (name, Wrapper: React.FC<VanisherWrapperProps>) => {
  let host: HTMLElement;
  let root: Root | undefined;

  const render = (node: React.ReactNode) => {
    root ??= createRoot(host);
    act(() => root!.render(node));
  };
  const wrapper = () => host.firstElementChild as HTMLElement;
  const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

  beforeEach(() => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    if (name === "VanisherNextWrapper") {
      (window as any).next = { version: "15.0.0", appDir: true };
    }
    vi.useFakeTimers({ now: START });
    vi.spyOn(console, "error").mockImplementation(() => {});
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(() => {
    act(() => root?.unmount());
    root = undefined;
    host.remove();
    delete (window as any).next;
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("keeps fading through unrelated re-renders", () => {
    const ui = () => (
      <Wrapper
        deadline={new Date(START.getTime() + 100_000)}
        updateIntervalMs={1000}
        style={{ color: "red" }}
        onDeadlineReached={() => {}}
      >
        <p>content</p>
      </Wrapper>
    );
    render(ui());
    advance(50_000);
    expect(Number(wrapper().style.opacity)).toBeCloseTo(0.5, 1);
    render(ui());
    advance(20_000);
    expect(Number(wrapper().style.opacity)).toBeCloseTo(0.3, 1);
  });

  it("notifies once, using the latest callback", () => {
    const first = vi.fn();
    const latest = vi.fn();
    const deadline = fromNow(1000);
    render(<Wrapper deadline={deadline} onDeadlineReached={first} />);
    render(<Wrapper deadline={deadline} onDeadlineReached={latest} />);
    advance(5000);
    render(<Wrapper deadline={deadline} onDeadlineReached={() => latest()} />);
    expect(first).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledTimes(1);
  });

  it("survives setState in an inline callback under StrictMode", () => {
    const App = () => {
      const [count, setCount] = React.useState(0);
      return (
        <Wrapper
          deadline={PAST}
          onDeadlineReached={() => setCount((value) => value + 1)}
        >
          {count}
        </Wrapper>
      );
    };
    render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    expect(host.textContent).toBe("1");
  });

  it("replaces expired content with the fallback", () => {
    const ui = (deadline: Date) => (
      <Wrapper deadline={deadline} fallback={<i>expired</i>}>
        <p>content</p>
      </Wrapper>
    );
    render(ui(fromNow(1000)));
    expect(host.textContent).toBe("content");
    advance(1000);
    expect(host.textContent).toBe("expired");
    expect(wrapper().style.opacity).toBe("");
    expect(wrapper().style.pointerEvents).toBe("");
    expect(wrapper().hasAttribute("inert")).toBe(false);
    render(ui(fromNow(DAY)));
    expect(host.textContent).toBe("content");
  });

  it("becomes visible again when an expired deadline is extended", () => {
    render(<Wrapper deadline={PAST}>content</Wrapper>);
    expect(wrapper().style.opacity).toBe("0");
    expect(wrapper().hasAttribute("inert")).toBe(true);
    render(<Wrapper deadline={fromNow(DAY)}>content</Wrapper>);
    expect(wrapper().style.opacity).toBe("");
    expect(wrapper().style.pointerEvents).toBe("");
    expect(wrapper().hasAttribute("inert")).toBe(false);
  });

  it("hydrates a page that was rendered before the deadline", () => {
    const recover = vi.fn();
    const ui = (
      <Wrapper deadline={fromNow(1000)} fallback={<i>expired</i>}>
        content
      </Wrapper>
    );
    host.innerHTML = '<div class="">content</div>';
    vi.setSystemTime(START.getTime() + DAY);
    act(() => {
      root = hydrateRoot(host, ui, { onRecoverableError: recover });
    });
    expect(recover).not.toHaveBeenCalled();
    expect(host.textContent).toBe("expired");
  });

  it("keeps content visible and reports an invalid deadline", () => {
    render(<Wrapper deadline="not-a-date">content</Wrapper>);
    expect(host.textContent).toBe("content");
    expect(console.error).toHaveBeenCalledWith(
      "Failed to initialize Vanisher:",
      expect.any(Error),
    );
  });

  it("clears its timer on unmount", () => {
    render(<Wrapper deadline={fromNow(DAY)}>content</Wrapper>);
    act(() => root!.unmount());
    root = undefined;
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("environment mismatch", () => {
  const setNodeEnv = (value: string) => {
    (process.env as Record<string, string>)["NODE_ENV"] = value;
  };
  const mount = (node: React.ReactNode) => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement("div");
    const root = createRoot(host);
    act(() => root.render(node));
    return { host, unmount: () => act(() => root.unmount()) };
  };

  afterEach(() => {
    setNodeEnv("test");
    delete (window as any).next;
    vi.restoreAllMocks();
  });

  it("renders children when Next.js is not detected", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const { host, unmount } = mount(
      <VanisherNextWrapper deadline={fromNow(DAY)} fallback="expired">
        content
      </VanisherNextWrapper>,
    );
    expect(host.textContent).toBe("content");
    expect(error).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("shows the React-in-Next.js notice only outside production", () => {
    (window as any).next = { version: "15.0.0", appDir: true };
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const ui = (
      <VanisherReactWrapper deadline={fromNow(DAY)}>
        content
      </VanisherReactWrapper>
    );
    const development = mount(ui);
    expect(development.host.textContent).toContain("INCOMPATIBLE");
    development.unmount();

    setNodeEnv("production");
    const production = mount(ui);
    expect(production.host.textContent).toBe("content");
    production.unmount();
  });
});
