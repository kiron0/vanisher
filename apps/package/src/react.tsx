import * as React from "react";
import { type VanisherWrapperProps } from "./types";
import { useVanisher } from "./useVanisher";
import { isNextJS, isProduction, warnOnce } from "./utils";

const NEXT_JS_WARNING =
  "Vanisher: vanisher/react is used in Next.js. Import VanisherNextWrapper from vanisher/next instead.";

const VanisherReactWrapper: React.FC<VanisherWrapperProps> = React.memo(
  (props) => {
    const { children, className = "", fallback } = props;
    const [showIncompatibleNotice, setShowIncompatibleNotice] =
      React.useState(false);
    const { containerRef, containerStyle, showFallback } = useVanisher(
      props,
      !showIncompatibleNotice,
    );

    // Environment detection effect
    React.useEffect(() => {
      if (isNextJS() && !isProduction()) {
        warnOnce(NEXT_JS_WARNING);
        setShowIncompatibleNotice(true);
      }
    }, []);

    // Always call hooks in the same order - render different content based on environment
    if (showIncompatibleNotice) {
      return (
        <div
          style={{
            background: "#dc2626",
            color: "white",
            padding: "20px",
            margin: "0",
            borderRadius: "8px",
            fontFamily: "monospace",
            fontSize: "14px",
            lineHeight: "1.5",
            border: "2px solid #b91c1c",
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 9999,
            maxWidth: "800px",
            width: "90%",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
          }}
        >
          <h3 style={{ margin: "0 0 15px 0", fontSize: "16px" }}>
            🚨 INCOMPATIBLE COMPONENT DETECTED
          </h3>
          <p style={{ margin: "0 0 15px 0" }}>
            You&apos;re using <code>vanisher/react</code> in a Next.js project.
            Use the Next.js component instead. Visitors to your live site never
            see this notice.
          </p>
          <div
            style={{
              background: "#b91c1c",
              padding: "10px",
              borderRadius: "4px",
              margin: "10px 0",
            }}
          >
            <strong>Quick Fix:</strong>
            <br />
            Replace:{" "}
            <code>
              import &#123; VanisherReactWrapper &#125; from
              &apos;vanisher/react&apos;
            </code>
            <br />
            With:{" "}
            <code>
              import &#123; VanisherNextWrapper &#125; from
              &apos;vanisher/next&apos;
            </code>
          </div>
          <p style={{ margin: "0", fontSize: "12px", opacity: "0.9" }}>
            Check:{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
              href="https://vanisher.js.org/examples/next"
            >
              https://vanisher.js.org/examples/next
            </a>
          </p>
        </div>
      );
    }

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

VanisherReactWrapper.displayName = "VanisherReactWrapper";

export { VanisherReactWrapper, type VanisherWrapperProps };
