import * as React from "react";
import { Vanisher } from "./index";
import type { VanisherWrapperProps } from "./types";
import { toTimestamp } from "./utils";

interface UseVanisherResult {
  containerRef: React.RefObject<HTMLDivElement | null>;
  containerStyle: React.CSSProperties;
  showFallback: boolean;
}

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

const useVanisher = (
  {
    deadline,
    startDate,
    onDeadlineReached,
    updateIntervalMs,
    fadeDurationMs,
    style,
    fallback,
  }: VanisherWrapperProps,
  isEnabled: boolean,
): UseVanisherResult => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const vanisherRef = React.useRef<Vanisher | null>(null);
  const notifiedDeadlineRef = React.useRef<number | null>(null);
  const latestRef = React.useRef({
    onDeadlineReached,
    updateIntervalMs,
    fadeDurationMs,
    style,
  });
  const [expiredDeadline, setExpiredDeadline] = React.useState<number | null>(
    null,
  );

  const deadlineTime = toTimestamp(deadline);
  const startTime =
    startDate === undefined ? undefined : toTimestamp(startDate);
  const isDeadlinePassed = deadlineTime <= Date.now();
  const hasFallback = fallback !== undefined && fallback !== null;
  const showFallback = hasFallback && expiredDeadline === deadlineTime;

  useIsomorphicLayoutEffect(() => {
    latestRef.current = {
      onDeadlineReached,
      updateIntervalMs,
      fadeDurationMs,
      style,
    };
  });

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!isEnabled || showFallback || !container) return;

    const latest = latestRef.current;
    container.style.opacity = String(latest.style?.opacity ?? "");
    container.style.pointerEvents = latest.style?.pointerEvents ?? "";
    container.style.userSelect = latest.style?.userSelect ?? "";

    try {
      vanisherRef.current = new Vanisher({
        deadline: deadlineTime,
        startDate: startTime,
        updateIntervalMs: latest.updateIntervalMs,
        fadeDurationMs: latest.fadeDurationMs,
        targetElement: container,
        onDeadlineReached: () => {
          setExpiredDeadline(deadlineTime);
          if (notifiedDeadlineRef.current === deadlineTime) return;
          notifiedDeadlineRef.current = deadlineTime;
          latestRef.current.onDeadlineReached?.();
        },
      });
    } catch (error) {
      console.error("Failed to initialize Vanisher:", error);
    }

    return () => {
      vanisherRef.current?.destroy();
      vanisherRef.current = null;
    };
  }, [deadlineTime, startTime, isEnabled, showFallback]);

  React.useEffect(() => {
    vanisherRef.current?.updateOptions({ updateIntervalMs, fadeDurationMs });
  }, [updateIntervalMs, fadeDurationMs]);

  const containerStyle: React.CSSProperties =
    isEnabled && isDeadlinePassed && !showFallback
      ? { ...style, opacity: 0, pointerEvents: "none", userSelect: "none" }
      : { ...style };

  return { containerRef, containerStyle, showFallback };
};

export { useVanisher };
