import { Vanisher, type VanisherOptions } from "../src/index";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const createElement = () => {
  const element = document.createElement("div");
  document.body.append(element);
  return element;
};

const fromNow = (ms: number) => new Date(Date.now() + ms);

describe("Vanisher behavior", () => {
  const instances: Vanisher[] = [];
  const create = (options: VanisherOptions) => {
    const instance = new Vanisher(options);
    instances.push(instance);
    return instance;
  };

  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-01-01T00:00:00Z") });
  });

  afterEach(() => {
    instances.splice(0).forEach((instance) => instance.destroy());
    document.body.innerHTML = "";
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("notifies exactly once for a deadline in the past", () => {
    const onDeadlineReached = vi.fn();
    create({
      deadline: fromNow(-1),
      targetElement: createElement(),
      updateIntervalMs: 1000,
      onDeadlineReached,
    });
    vi.advanceTimersByTime(HOUR);
    expect(onDeadlineReached).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("vanishes at the deadline even when the interval is longer", () => {
    const element = createElement();
    const onDeadlineReached = vi.fn();
    create({
      deadline: fromNow(MINUTE),
      targetElement: element,
      updateIntervalMs: DAY,
      onDeadlineReached,
    });
    vi.advanceTimersByTime(MINUTE - 1);
    expect(onDeadlineReached).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onDeadlineReached).toHaveBeenCalledTimes(1);
    expect(element.style.opacity).toBe("0");
  });

  it("fades gradually with the default interval on short deadlines", () => {
    const element = createElement();
    create({ deadline: fromNow(10 * MINUTE), targetElement: element });
    vi.advanceTimersByTime(5 * MINUTE);
    expect(Number(element.style.opacity)).toBeCloseTo(0.5, 1);
  });

  it.each([Infinity, 30 * DAY, 0, -5, NaN])(
    "never schedules a runaway timer for updateIntervalMs %p",
    (updateIntervalMs) => {
      const setTimer = vi.spyOn(window, "setTimeout");
      create({
        deadline: fromNow(90 * DAY),
        targetElement: createElement(),
        updateIntervalMs,
      });
      const delay = setTimer.mock.calls[0]![1]!;
      expect(delay).toBeGreaterThanOrEqual(16);
      expect(delay).toBeLessThanOrEqual(2 ** 31 - 1);
    },
  );

  it("stays active during the final hour", () => {
    const instance = create({
      deadline: fromNow(30 * MINUTE),
      targetElement: createElement(),
    });
    expect(instance.getStatus()).toMatchObject({
      isActive: true,
      hoursRemaining: 0,
    });
    vi.advanceTimersByTime(30 * MINUTE);
    expect(instance.getStatus()).toMatchObject({ isActive: false, opacity: 0 });
  });

  it("restores the element's own inline styles on destroy", () => {
    const element = createElement();
    element.style.cssText =
      "opacity: 0.8; transition: color 1s; pointer-events: none; user-select: text";
    const before = element.style.cssText;
    const instance = create({ deadline: fromNow(-1), targetElement: element });
    expect(element.hasAttribute("inert")).toBe(true);
    instance.destroy();
    expect(element.style.cssText).toBe(before);
    expect(element.hasAttribute("inert")).toBe(false);
  });

  it("moves the effect when the target changes", () => {
    const first = createElement();
    const second = createElement();
    const instance = create({
      deadline: fromNow(10_000),
      targetElement: first,
      updateIntervalMs: 100,
    });
    vi.advanceTimersByTime(5000);
    instance.updateOptions({ targetElement: second });
    expect(first.style.opacity).toBe("");
    expect(first.style.transition).toBe("");
    expect(Number(second.style.opacity)).toBeCloseTo(0.5, 1);
    vi.advanceTimersByTime(5000);
    expect(second.style.opacity).toBe("0");
  });

  it("keeps running when the callback extends the deadline", () => {
    const element = createElement();
    const onDeadlineReached = vi.fn(() => {
      if (onDeadlineReached.mock.calls.length === 1) {
        instance.updateOptions({ deadline: fromNow(1000) });
      }
    });
    const instance: Vanisher = create({
      deadline: fromNow(1000),
      targetElement: element,
      onDeadlineReached,
    });
    vi.advanceTimersByTime(1000);
    expect(element.style.opacity).toBe("1");
    expect(element.hasAttribute("inert")).toBe(false);
    vi.advanceTimersByTime(1000);
    expect(onDeadlineReached).toHaveBeenCalledTimes(2);
    expect(element.style.opacity).toBe("0");
  });

  it("stops its timer even when the callback throws", () => {
    create({
      deadline: fromNow(1000),
      targetElement: createElement(),
      onDeadlineReached: () => {
        throw new Error("boom");
      },
    });
    expect(() => vi.advanceTimersByTime(1000)).toThrow("boom");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("does not recurse when the callback calls reset", () => {
    const onDeadlineReached = vi.fn(() => instance.reset());
    const instance: Vanisher = create({
      deadline: fromNow(1000),
      targetElement: createElement(),
      onDeadlineReached,
    });
    vi.advanceTimersByTime(1000);
    expect(onDeadlineReached).toHaveBeenCalledTimes(1);
  });

  it("never falls back to the whole page when the target is null", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    create({
      deadline: fromNow(-1),
      targetElement: document.getElementById("missing") as any,
    });
    expect(document.body.style.opacity).toBe("");
    expect(warn).toHaveBeenCalledWith("Vanisher: Target element not found");
  });

  it("accepts numeric timestamps and rejects missing deadlines", () => {
    const deadline = Date.now() + DAY;
    const instance = create({ deadline, targetElement: createElement() });
    expect(instance.getDeadlineDate().getTime()).toBe(deadline);
    [null, undefined, {}, NaN, ""].forEach((invalid) => {
      expect(() => new Vanisher({ deadline: invalid as any })).toThrow(
        "Invalid deadline date provided",
      );
    });
  });

  it("is isolated from mutation of the dates it shares", () => {
    const deadline = fromNow(DAY);
    const expected = deadline.getTime();
    const instance = create({ deadline, targetElement: createElement() });
    deadline.setTime(0);
    instance.getDeadlineDate().setTime(0);
    expect(instance.getDeadlineDate().getTime()).toBe(expected);
  });

  it("keeps fade progress across page loads when startDate is set", () => {
    const element = createElement();
    const instance = create({
      deadline: fromNow(DAY),
      startDate: fromNow(-3 * DAY),
      targetElement: element,
    });
    expect(Number(element.style.opacity)).toBeCloseTo(0.25);
    instance.reset();
    expect(Number(element.style.opacity)).toBeCloseTo(0.25);
    expect(() => create({ deadline: fromNow(DAY), startDate: "nope" })).toThrow(
      "Invalid start date provided",
    );
  });

  it("catches up when a suspended tab becomes visible", () => {
    const element = createElement();
    create({ deadline: fromNow(HOUR), targetElement: element });
    vi.setSystemTime(Date.now() + 2 * HOUR);
    document.dispatchEvent(new Event("visibilitychange"));
    expect(element.style.opacity).toBe("0");
  });

  it("releases timers and listeners on destroy", () => {
    const element = createElement();
    const instance = create({
      deadline: fromNow(HOUR),
      targetElement: element,
    });
    instance.destroy();
    instance.updateOptions({ deadline: fromNow(DAY), updateIntervalMs: 100 });
    document.dispatchEvent(new Event("visibilitychange"));
    expect(vi.getTimerCount()).toBe(0);
    expect(element.style.opacity).toBe("");
  });
});
