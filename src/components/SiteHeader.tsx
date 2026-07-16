import { useEffect, useRef } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function SiteHeader() {
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let animationFrame = 0;

    const updateNavigation = () => {
      const navigation = navRef.current;
      if (!navigation) return;

      const scrollY = window.scrollY;
      const strength = Math.min(1, scrollY / 120);
      const colorPhase = scrollY * 0.012;
      const horizontalPhase = scrollY * 0.0075;
      navigation.dataset.scrolled = scrollY > 2 ? "true" : "false";
      navigation.style.setProperty("--gradient-strength", strength.toFixed(3));
      navigation.style.setProperty("--gradient-shift-x", `${Math.sin(horizontalPhase) * 78}px`);
      navigation.style.setProperty(
        "--gradient-shift-y",
        `${Math.sin(horizontalPhase * 0.53 + 0.8) * 5}px`,
      );
      navigation.style.setProperty(
        "--gradient-a",
        `hsl(${338 + Math.sin(colorPhase) * 12} 100% 61%)`,
      );
      navigation.style.setProperty(
        "--gradient-b",
        `hsl(${46 + Math.cos(colorPhase * 0.87) * 10} 100% 64%)`,
      );
      navigation.style.setProperty(
        "--gradient-c",
        `hsl(${184 + Math.sin(colorPhase * 0.72 + 1.2) * 14} 94% 54%)`,
      );
      navigation.style.setProperty(
        "--gradient-d",
        `hsl(${232 + Math.cos(colorPhase * 0.64 + 0.8) * 16} 94% 58%)`,
      );
      navigation.style.setProperty(
        "--gradient-e",
        `hsl(${70 + Math.sin(colorPhase * 0.55 + 2.1) * 8} 96% 72%)`,
      );
      animationFrame = 0;
    };

    const requestNavigationUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateNavigation);
    };

    updateNavigation();
    window.addEventListener("scroll", requestNavigationUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", requestNavigationUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <header className="pointer-events-none sticky top-4 z-[100] px-3 sm:px-4 lg:top-5 lg:px-5">
      <div
        ref={navRef}
        className="nav-shell pointer-events-auto mx-auto flex h-[68px] max-w-[1600px] items-center justify-between border border-[var(--line-strong)] px-5 md:px-8 lg:px-10"
      >
        <a
          href="/#top"
          className="font-display text-[29px] leading-none tracking-[-0.04em]"
          aria-label="Web and Wolf home"
        >
          Web &amp; Wolf
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-3 md:gap-8">
          <a
            className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block"
            href="/#services"
          >
            <span className="nav-link-label">Services</span>
          </a>
          <a
            className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block"
            href="/#process"
          >
            <span className="nav-link-label">Process</span>
          </a>
          <a
            className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--ink)] px-4 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)] md:px-6"
            href="mailto:hello@webandwolf.com?subject=Estimate%20Request"
          >
            <span className="nav-button-content">
              Start a Project{" "}
              <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <Arrow />
              </span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
