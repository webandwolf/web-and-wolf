import { useEffect, useId, useRef, useState } from "react";

type AnimatedSectionRuleProps = {
  mode?: "scroll" | "continuous";
};

export default function AnimatedSectionRule({ mode = "scroll" }: AnimatedSectionRuleProps) {
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const patternRef = useRef<SVGPatternElement | null>(null);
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

  useEffect(() => {
    if (mode !== "scroll" || reduceMotion) return;

    let animationFrame = 0;
    const updateFromScroll = () => {
      const phase = ((window.scrollY * 0.34) % 20 + 20) % 20;
      patternRef.current?.setAttribute("x", `${-phase}`);
      animationFrame = 0;
    };
    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [mode, reduceMotion]);

  return (
    <div ref={ruleRef} className="section-rule" aria-hidden="true">
      <svg width="100%" height="5" focusable="false">
        <defs>
          <pattern ref={patternRef} id={patternId} width="20" height="4" patternUnits="userSpaceOnUse">
            {mode === "continuous" && isVisible && !reduceMotion ? (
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

export function StraightSectionRule() {
  return <div className="straight-section-rule" aria-hidden="true" />;
}
