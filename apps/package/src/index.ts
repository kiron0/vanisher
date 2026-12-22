import type {
  VanisherOptions,
  VanisherResult,
  VanisherWrapperProps,
} from "./types";
import { toTimestamp } from "./utils/date";

// Performance optimization: Cache frequently used values
const ONE_DAY_MS = 1000 * 60 * 60 * 24;
const ONE_HOUR_MS = 1000 * 60 * 60;
const MIN_OPACITY_CHANGE = 0.01;
const DEFAULT_UPDATE_INTERVAL = 1000 * 60 * 60; // 1 hour
const DEFAULT_FADE_DURATION = 300;
const MIN_TIMER_DELAY = 16;
const MAX_TIMER_DELAY = 2 ** 31 - 1;

interface ResolvedOptions {
  targetElement: string | HTMLElement | null;
  onDeadlineReached: () => void;
  updateIntervalMs: number;
  fadeDurationMs: number;
}

interface OriginalState {
  opacity: string;
  transition: string;
  pointerEvents: string;
  userSelect: string;
  inert: boolean;
}

class Vanisher {
  private options: ResolvedOptions;
  private targetElement: HTMLElement | null = null;
  private originalState: OriginalState | null = null;
  private deadlineTime: number;
  private startTime: number;
  private hasFixedStart: boolean;
  private hasFixedInterval: boolean;
  private timerId: number | null = null;
  private lastOpacity: number = 1;
  private isInteractionDisabled = false;
  private isDeadlineNotified = false;

  constructor(options: VanisherOptions) {
    this.deadlineTime = this.parseDeadline(options.deadline);
    this.hasFixedStart = options.startDate !== undefined;
    this.startTime = this.parseStart(options.startDate);
    this.hasFixedInterval = options.updateIntervalMs !== undefined;

    this.options = {
      targetElement:
        options.targetElement === undefined ? "body" : options.targetElement,
      onDeadlineReached: options.onDeadlineReached || (() => {}),
      updateIntervalMs: options.updateIntervalMs ?? DEFAULT_UPDATE_INTERVAL,
      fadeDurationMs: options.fadeDurationMs ?? DEFAULT_FADE_DURATION,
    };

    this.attach();
    this.refresh();
  }

  private parseDeadline(deadline: VanisherOptions["deadline"]): number {
    const time = toTimestamp(deadline);
    if (Number.isNaN(time)) {
      throw new Error(
        "Invalid deadline date provided. Please provide a valid Date object or date string.",
      );
    }
    return time;
  }

  private parseStart(startDate: VanisherOptions["startDate"]): number {
    if (startDate === undefined) return Date.now();

    const time = toTimestamp(startDate);
    if (Number.isNaN(time)) {
      throw new Error(
        "Invalid start date provided. Please provide a valid Date object or date string.",
      );
    }
    return time;
  }

  private getElement(): HTMLElement | null {
    if (typeof document === "undefined") return null;

    const { targetElement } = this.options;
    if (!targetElement) return null;

    if (typeof targetElement === "string") {
      return targetElement === "body"
        ? document.body
        : document.querySelector<HTMLElement>(targetElement);
    }
    return targetElement;
  }

  private attach(): void {
    const element = this.getElement();
    this.targetElement = element;

    if (!element) {
      if (typeof document !== "undefined") {
        console.warn("Vanisher: Target element not found");
      }
      return;
    }

    this.originalState = {
      opacity: element.style.opacity,
      transition: element.style.transition,
      pointerEvents: element.style.pointerEvents,
      userSelect: element.style.userSelect,
      inert: element.hasAttribute("inert"),
    };
    this.lastOpacity = 1;

    // Only set transition if not already set
    if (!element.style.transition) {
      this.applyTransition(element);
    }
  }

  private detach(): void {
    this.stop();

    if (this.targetElement && this.originalState) {
      this.enableInteraction();
      this.targetElement.style.opacity = this.originalState.opacity;
      this.targetElement.style.transition = this.originalState.transition;
    }

    this.targetElement = null;
    this.originalState = null;
  }

  private applyTransition(element: HTMLElement): void {
    element.style.transition = `opacity ${this.options.fadeDurationMs}ms ease-in-out`;
  }

  private disableInteraction(): void {
    if (!this.targetElement) return;

    this.isInteractionDisabled = true;
    this.targetElement.style.pointerEvents = "none";
    this.targetElement.style.userSelect = "none";
    this.targetElement.setAttribute("inert", "");
  }

  private enableInteraction(): void {
    if (
      !this.isInteractionDisabled ||
      !this.targetElement ||
      !this.originalState
    ) {
      return;
    }

    this.isInteractionDisabled = false;
    this.targetElement.style.pointerEvents = this.originalState.pointerEvents;
    this.targetElement.style.userSelect = this.originalState.userSelect;
    if (!this.originalState.inert) {
      this.targetElement.removeAttribute("inert");
    }
  }

  private calculateOpacity(currentTime: number): number {
    const remaining = this.deadlineTime - currentTime;
    if (remaining <= 0) return 0;

    const totalPeriod = Math.max(1, this.deadlineTime - this.startTime);
    return Math.min(1, remaining / totalPeriod);
  }

  private refresh(): void {
    if (!this.targetElement) return;

    const currentTime = Date.now();
    if (currentTime >= this.deadlineTime) {
      this.expire();
      return;
    }

    const opacity = this.calculateOpacity(currentTime);

    // Only update if opacity change is significant
    if (
      this.isInteractionDisabled ||
      Math.abs(this.lastOpacity - opacity) > MIN_OPACITY_CHANGE
    ) {
      this.lastOpacity = opacity;
      this.targetElement.style.opacity = opacity.toString();
      this.enableInteraction();
    }

    this.scheduleRefresh(this.deadlineTime - currentTime);
  }

  private expire(): void {
    if (!this.targetElement) return;

    this.stop();
    this.lastOpacity = 0;
    this.targetElement.style.opacity = "0";
    this.disableInteraction();

    if (this.isDeadlineNotified) return;
    this.isDeadlineNotified = true;
    this.options.onDeadlineReached();
  }

  private getUpdateInterval(): number {
    const { updateIntervalMs } = this.options;
    if (this.hasFixedInterval && !Number.isNaN(updateIntervalMs)) {
      return updateIntervalMs;
    }

    const visibleStep =
      (this.deadlineTime - this.startTime) * MIN_OPACITY_CHANGE;
    return Math.min(DEFAULT_UPDATE_INTERVAL, visibleStep);
  }

  private scheduleRefresh(remaining: number): void {
    this.clearTimer();

    const delay = Math.min(
      Math.max(this.getUpdateInterval(), MIN_TIMER_DELAY),
      Math.max(remaining, 1),
      MAX_TIMER_DELAY,
    );
    this.timerId = window.setTimeout(() => this.refresh(), delay);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }

  private clearTimer(): void {
    if (this.timerId === null) return;

    window.clearTimeout(this.timerId);
    this.timerId = null;
  }

  private stop(): void {
    this.clearTimer();
    if (typeof document !== "undefined") {
      document.removeEventListener(
        "visibilitychange",
        this.handleVisibilityChange,
      );
    }
  }

  private handleVisibilityChange = (): void => {
    if (document.visibilityState === "visible") {
      this.refresh();
    }
  };

  public getStatus(): VanisherResult {
    const currentTime = Date.now();
    const remaining = Math.max(0, this.deadlineTime - currentTime);

    return {
      opacity: this.calculateOpacity(currentTime),
      daysRemaining: Math.floor(remaining / ONE_DAY_MS),
      hoursRemaining: Math.floor((remaining % ONE_DAY_MS) / ONE_HOUR_MS),
      isActive: remaining > 0,
    };
  }

  public getDeadlineDate(): Date {
    return new Date(this.deadlineTime);
  }

  public getDaysRemaining(): number {
    return this.getStatus().daysRemaining;
  }

  public updateOptions(newOptions: Partial<VanisherOptions>): void {
    const deadlineTime =
      newOptions.deadline === undefined
        ? undefined
        : this.parseDeadline(newOptions.deadline);
    const startTime =
      newOptions.startDate === undefined
        ? undefined
        : this.parseStart(newOptions.startDate);

    if (deadlineTime !== undefined) {
      this.deadlineTime = deadlineTime;
      this.isDeadlineNotified = false;
      if (!this.hasFixedStart) {
        this.startTime = Date.now();
      }
    }

    if (startTime !== undefined) {
      this.startTime = startTime;
      this.hasFixedStart = true;
    }

    if (newOptions.onDeadlineReached !== undefined) {
      this.options.onDeadlineReached = newOptions.onDeadlineReached;
    }

    if (newOptions.updateIntervalMs !== undefined) {
      this.options.updateIntervalMs = newOptions.updateIntervalMs;
      this.hasFixedInterval = true;
    }

    if (
      newOptions.fadeDurationMs !== undefined &&
      newOptions.fadeDurationMs !== this.options.fadeDurationMs
    ) {
      this.options.fadeDurationMs = newOptions.fadeDurationMs;
      if (this.targetElement) {
        this.applyTransition(this.targetElement);
      }
    }

    if (newOptions.targetElement !== undefined) {
      this.options.targetElement = newOptions.targetElement;
      this.detach();
      this.attach();
    }

    this.refresh();
  }

  public reset(): void {
    if (!this.hasFixedStart) {
      this.startTime = Date.now();
    }

    if (this.targetElement) {
      this.lastOpacity = 1;
      this.targetElement.style.opacity = "1";
      this.enableInteraction();
    }

    this.refresh();
  }

  public destroy(): void {
    this.detach();
  }
}

// Optimized factory function
function createVanisher(options: VanisherOptions): Vanisher {
  return new Vanisher(options);
}

export { createVanisher, Vanisher };

export type { VanisherOptions, VanisherResult, VanisherWrapperProps };
