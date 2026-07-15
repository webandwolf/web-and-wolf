import { useEffect, useId, useRef, useState } from "react";

export default function AnimatedSectionRule() {
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const patternId = `section-wave-${useId().replaceAll(":", "")}`;
  const [isVisible, setIsVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const rule = ruleRef.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(motionQuery.matches);
    if (!rule || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "12% 0px", threshold: 0 },
    );
    observer.observe(rule);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ruleRef} className="section-rule" aria-hidden="true">
      <svg width="100%" height="5" focusable="false">
        <defs>
          <pattern id={patternId} width="20" height="4" patternUnits="userSpaceOnUse">
            {isVisible && !reduceMotion ? (
              <animate attributeName="x" from="-20" to="0" dur="0.3s" repeatCount="indefinite" />
            ) : null}
            <path
              d="M0,0.5 c5,0 5,3 10,3 s5,-3 10,-3 c5,0 5,3 10,3 s5,-3 10,-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </pattern>
        </defs>
        <rect width="100%" height="4" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
