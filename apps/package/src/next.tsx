import * as React from "react";
import { type VanisherWrapperProps } from "./types";
import { useVanisher } from "./useVanisher";
import {
  createWarningFunction,
  isNextJS,
  NEXTJS_WARNING_CONFIG,
} from "./utils";

const showNextJSWarning = createWarningFunction(NEXTJS_WARNING_CONFIG);

// Memoized component to prevent unnecessary re-renders
const VanisherNextWrapper: React.FC<VanisherWrapperProps> = React.memo(
  (props) => {
    const { children, className = "", fallback } = props;
    const { containerRef, containerStyle, showFallback } = useVanisher(
      props,
      true,
    );

    // Environment detection effect
    React.useEffect(() => {
      if (!isNextJS()) {
        showNextJSWarning();
      }
    }, []);

    return (
      <div
        ref={containerRef}
        className={className}
        style={containerStyle}
        suppressHydrationWarning
      >
        {showFallback ? fallback : children}
      </div>
    );
  },
);

VanisherNextWrapper.displayName = "VanisherNextWrapper";

export { VanisherNextWrapper, type VanisherWrapperProps };
