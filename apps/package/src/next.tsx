import * as React from "react";
import { type VanisherWrapperProps } from "./types";
import { useVanisher } from "./useVanisher";
import { isNextJS, warnOnce } from "./utils";

const NOT_NEXT_JS_WARNING =
  "Vanisher: vanisher/next is used outside Next.js. Import VanisherReactWrapper from vanisher/react instead.";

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
        warnOnce(NOT_NEXT_JS_WARNING);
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
