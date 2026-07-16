import { useEffect, useId, useRef, useState } from "react";

type AnimatedSectionRuleProps = {
  mode?: "scroll" | "continuous";
};

const createWavePath = (intensity: number, maximumAmplitude = 3.1) => {
  const offset = Number((intensity * maximumAmplitude).toFixed(3));
  const reverseOffset = -offset;
  return `M0,4 c5,0 5,${offset} 10,${offset} s5,${reverseOffset} 10,${reverseOffset} c5,0 5,${offset} 10,${offset} s5,${reverseOffset} 10,${reverseOffset}`;
};

export default function AnimatedSectionRule({ mode = "scroll" }: AnimatedSectionRuleProps) {
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const patternRef = useRef<SVGPatternElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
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
    let settleTimer = 0;
    let currentIntensity = 0;
    let targetIntensity = 0;
    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();

    const renderWave = () => {
      currentIntensity += (targetIntensity - currentIntensity) * 0.19;
      pathRef.current?.setAttribute("d", createWavePath(currentIntensity));
      if (Math.abs(targetIntensity - currentIntensity) > 0.004) {
        animationFrame = window.requestAnimationFrame(renderWave);
      } else {
        currentIntensity = targetIntensity;
        pathRef.current?.setAttribute("d", createWavePath(currentIntensity));
        animationFrame = 0;
      }
    };

    const requestWaveRender = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(renderWave);
    };

    const updateFromScroll = () => {
      const now = performance.now();
      const scrollY = window.scrollY;
      const distance = Math.abs(scrollY - lastScrollY);
      const elapsed = Math.max(16, now - lastScrollTime);
      const velocity = distance / elapsed;
      const phase = ((window.scrollY * 0.34) % 20 + 20) % 20;
      patternRef.current?.setAttribute("x", `${-phase}`);
      targetIntensity = Math.min(1, Math.max(0.22, velocity * 2.8));
      lastScrollY = scrollY;
      lastScrollTime = now;
      requestWaveRender();

      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        targetIntensity = 0;
        requestWaveRender();
      }, 110);
    };

    pathRef.current?.setAttribute("d", createWavePath(0));
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.clearTimeout(settleTimer);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [mode, reduceMotion]);

  return (
    <div ref={ruleRef} className="section-rule" aria-hidden="true">
      <svg width="100%" height="9" focusable="false">
        <defs>
          <pattern ref={patternRef} id={patternId} width="20" height="8" patternUnits="userSpaceOnUse">
            {mode === "continuous" && isVisible && !reduceMotion ? (
              <animate attributeName="x" from="-20" to="0" dur="0.3s" repeatCount="indefinite" />
            ) : null}
            <path
              ref={pathRef}
              d={createWavePath(mode === "continuous" ? 1 : 0, mode === "scroll" ? 3.1 : 1.5)}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </pattern>
        </defs>
        <rect width="100%" height="8" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

export function StraightSectionRule() {
  return <div className="straight-section-rule" aria-hidden="true" />;
}
