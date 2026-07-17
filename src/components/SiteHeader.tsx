import { useEffect, useRef } from "react";
import { useSiteContent } from "../content/SiteContentProvider";

const Arrow = () => <span aria-hidden="true">↗</span>;

function BrandLogo({ src }: { src: string }) {
  return (
    <svg
      className="site-logo-svg"
      viewBox="0 0 1500 370"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask
          id="web-and-wolf-logo-mask"
          x="0"
          y="0"
          width="1500"
          height="370"
          maskUnits="userSpaceOnUse"
          style={{ maskType: "alpha" }}
        >
          <image
            href={src}
            width="1500"
            height="370"
            preserveAspectRatio="xMidYMid meet"
          />
        </mask>
      </defs>
      <rect
        width="1500"
        height="370"
        fill="currentColor"
        mask="url(#web-and-wolf-logo-mask)"
      />
    </svg>
  );
}

export default function SiteHeader() {
  const { content } = useSiteContent();
  const { settings } = content;
  const navRef = useRef<HTMLDivElement | null>(null);
  const logoSrc = settings.identity.logo?.src ?? "/images/brand/web-and-wolf-logotype.webp";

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
        className="nav-shell pointer-events-auto mx-auto flex h-[68px] max-w-[1600px] items-center justify-between border px-5 md:px-8 lg:px-10"
      >
        <a href="/#top" aria-label={settings.identity.homeLabel}>
          <BrandLogo src={logoSrc} />
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-3 md:gap-8">
          {settings.navigation.map((item) => (
            <a
              key={`${item.label}-${item.url}`}
              className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block"
              href={item.url}
            >
              <span className="nav-link-label">{item.label}</span>
            </a>
          ))}
          <a
            className="nav-cta group inline-flex min-h-11 items-center gap-3 rounded-full border px-4 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors md:px-6"
            href={settings.consultation.url}
          >
            <span className="nav-button-content">
              {settings.consultation.label}{" "}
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
