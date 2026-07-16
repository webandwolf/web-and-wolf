import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { whatWeDo } from "../content/siteContent";

const clamp = (value: number, minimum = 0, maximum = 1) =>
  Math.min(maximum, Math.max(minimum, value));

export default function WhatWeDoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const [revealedCharacters, setRevealedCharacters] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);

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
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        whatWeDo.frames.forEach((src) => {
          const image = new Image();
          image.decoding = "async";
          image.src = src;
        });
        observer.disconnect();
      },
      { rootMargin: "65% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setFrameIndex(0);
    if (isFlashing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const interval = window.setInterval(
        () => setFrameIndex((current) => (current + 1) % whatWeDo.frames.length),
        95,
      );
      return () => window.clearInterval(interval);
    }
  }, [isFlashing]);

  const copyStyle = {
    "--copy-offset": `${revealProgress * 8}svh`,
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`what-we-do ${isFlashing ? "is-flashing" : ""}`}
    >
      <div className="what-we-do__stage">
        <div className="what-we-do__frame" aria-hidden="true">
          <img
            key={whatWeDo.frames[frameIndex]}
            src={whatWeDo.frames[frameIndex]}
            alt=""
            decoding="async"
          />
        </div>

        <div className="what-we-do__copy" style={copyStyle}>
          <p className="sr-only">{whatWeDo.eyebrow}</p>
          <h2>{whatWeDo.title}</h2>
          <p className="what-we-do__body" aria-label={whatWeDo.body}>
            {Array.from(whatWeDo.body).map((character, index) => (
              <span
                key={`${character}-${index}`}
                aria-hidden="true"
                className={`what-we-do__character ${index < revealedCharacters ? "is-revealed" : ""}`}
                style={
                  {
                    "--char-drift": `${Math.sin(index * 1.71) * 10}px`,
                    "--char-overshoot": `${Math.sin(index * 1.71) * -0.8}px`,
                    "--char-rotation": `${Math.sin(index * 0.83) * 7}deg`,
                    "--char-delay": `${(index % 7) * 11}ms`,
                  } as CSSProperties
                }
              >
                {character === " " ? "\u00a0" : character}
              </span>
            ))}
          </p>
        </div>

        <button
          type="button"
          className="what-we-do__interaction-zone"
          aria-label="Preview Web & Wolf work"
          onPointerEnter={() => setIsFlashing(true)}
          onPointerLeave={() => setIsFlashing(false)}
          onFocus={() => setIsFlashing(true)}
          onBlur={() => setIsFlashing(false)}
        />
      </div>
    </section>
  );
}
