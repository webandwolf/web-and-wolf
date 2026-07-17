import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { HomepageContent } from "../content/models";

const clamp = (value: number, minimum = 0, maximum = 1) =>
  Math.min(maximum, Math.max(minimum, value));
export default function WhatWeDoSection({ content: whatWeDo }: { content: HomepageContent["whatWeDo"] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const previewStartedAtRef = useRef(0);
  const [revealProgress, setRevealProgress] = useState(0);
  const [revealedCharacters, setRevealedCharacters] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [isCycling, setIsCycling] = useState(false);
  const [isBodyEngageable, setIsBodyEngageable] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const bodyTokens = whatWeDo.body.split(/(\s+)/);
  const finalWordSpaceIndex = bodyTokens.length - 2;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let animationFrame = 0;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const sectionProgress = clamp(-rect.top / scrollableDistance);
      const nextRevealProgress = clamp((sectionProgress - 0.16) / 0.57);
      const nextCharacterCount = Math.floor(whatWeDo.body.length * nextRevealProgress);

      setRevealProgress((current) =>
        Math.abs(current - nextRevealProgress) > 0.002 ? nextRevealProgress : current,
      );
      setRevealedCharacters((current) =>
        current === nextCharacterCount ? current : nextCharacterCount,
      );
      animationFrame = 0;
    };
    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [whatWeDo.body.length]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        whatWeDo.frames.forEach((frame) => {
          const image = new Image();
          image.decoding = "async";
          image.src = frame.src;
        });
        observer.disconnect();
      },
      { rootMargin: "65% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [whatWeDo.frames]);

  useEffect(() => {
    if (isFlashing && isCycling && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const interval = window.setInterval(
        () => setFrameIndex((current) => (current + 1) % whatWeDo.frames.length),
        190,
      );
      return () => window.clearInterval(interval);
    }
  }, [isCycling, isFlashing]);

  useEffect(() => {
    if (revealedCharacters < whatWeDo.body.length) {
      setIsBodyEngageable(false);
      return;
    }

    const settleTimer = window.setTimeout(() => setIsBodyEngageable(true), 1200);
    return () => window.clearTimeout(settleTimer);
  }, [revealedCharacters]);

  const startPreview = () => {
    if (isFlashing) return;
    previewStartedAtRef.current = Date.now();
    setIsFlashing(true);
    setIsCycling(true);
  };

  const stopPreview = () => {
    setIsFlashing(false);
    setIsCycling(false);
    setFrameIndex(0);
  };

  const toggleCycling = () => {
    if (!isFlashing) return;
    setIsCycling((current) => !current);
  };

  const engageTrigger = (isEnabled = true) => {
    if (!isEnabled) return;
    if (isFlashing) {
      if (Date.now() - previewStartedAtRef.current < 350) return;
      toggleCycling();
      return;
    }
    startPreview();
  };

  const copyStyle = {
    "--copy-offset": `${revealProgress * 8}svh`,
  } as CSSProperties;
  let characterOffset = 0;

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`what-we-do ${isFlashing ? "is-flashing" : ""} ${isFlashing && !isCycling ? "is-paused" : ""}`}
    >
      <div
        className="what-we-do__stage"
        onPointerLeave={stopPreview}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) stopPreview();
        }}
      >
        <div className="what-we-do__frame" aria-hidden="true">
          <img
            key={whatWeDo.frames[frameIndex]?.src}
            src={whatWeDo.frames[frameIndex]?.src}
            alt=""
            decoding="async"
          />
        </div>

        <div className="what-we-do__copy" style={copyStyle}>
          <p className="what-we-do__kicker">
            <button
              type="button"
              className="what-we-do__text-trigger"
              onPointerEnter={startPreview}
              onFocus={startPreview}
              onClick={() => engageTrigger()}
            >
              {whatWeDo.eyebrow}
            </button>
          </p>
          <h2>
            <button
              type="button"
              className="what-we-do__text-trigger"
              onPointerEnter={startPreview}
              onFocus={startPreview}
              onClick={() => engageTrigger()}
            >
              {whatWeDo.heading}
            </button>
          </h2>
          <p className="what-we-do__body">
            <button
              type="button"
              className="what-we-do__body-trigger"
              aria-label={whatWeDo.body}
              disabled={!isBodyEngageable}
              data-engageable={isBodyEngageable ? "true" : "false"}
              onPointerEnter={startPreview}
              onFocus={startPreview}
              onClick={() => engageTrigger(isBodyEngageable)}
            >
              {bodyTokens.map((token, tokenIndex) => {
                const tokenOffset = characterOffset;
                characterOffset += token.length;

                if (/^\s+$/.test(token)) {
                  return (
                    <span key={`space-${tokenIndex}`} aria-hidden="true">
                      {tokenIndex === finalWordSpaceIndex ? "\u00a0" : token}
                    </span>
                  );
                }

                return (
                  <span key={`word-${tokenIndex}`} className="what-we-do__word" aria-hidden="true">
                    {Array.from(token).map((character, characterIndex) => {
                      const index = tokenOffset + characterIndex;
                      return (
                        <span
                          key={`${character}-${index}`}
                          className={`what-we-do__character ${index < revealedCharacters ? "is-revealed" : ""}`}
                          style={
                            {
                              "--char-drift": `${Math.sin(index * 1.71) * 10}px`,
                              "--char-overshoot": `${Math.sin(index * 1.71) * -0.8}px`,
                              "--char-rotation": `${Math.sin(index * 0.83) * 7}deg`,
                              "--char-delay": `${(index % 7) * 22}ms`,
                            } as CSSProperties
                          }
                        >
                          {character}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </button>
          </p>
        </div>

        {isFlashing ? (
          <button
            type="button"
            className="what-we-do__interaction-zone"
            aria-label={
              isCycling ? "Pause Web & Wolf work preview" : "Resume Web & Wolf work preview"
            }
            aria-pressed={!isCycling}
            onClick={toggleCycling}
          />
        ) : null}
      </div>
    </section>
  );
}
