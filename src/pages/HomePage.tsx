import { useEffect, useRef, useState } from "react";
import AnimatedSectionRule, { StraightSectionRule } from "../components/AnimatedSectionRule";
import DraggableHeroGallery from "../components/DraggableHeroGallery";
import ServiceMediaBackdrop from "../components/ServiceMediaBackdrop";
import WhatWeDoSection from "../components/WhatWeDoSection";
import type { ActiveServiceMedia } from "../components/ServiceMediaBackdrop";
import { heroMedia, imageBase, industries, services } from "../content/siteContent";

const Arrow = () => <span aria-hidden="true">↗</span>;

function IndustrySequence({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className="ticker-sequence" aria-hidden={hidden || undefined}>
      {industries.map((industry) => (
        <span className="contents" key={industry}>
          <span>{industry}</span>
          <span aria-hidden="true">·</span>
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  const navRef = useRef<HTMLDivElement | null>(null);
  const [activeServiceMedia, setActiveServiceMedia] = useState<ActiveServiceMedia | null>(null);
  const isServiceMediaActive = activeServiceMedia !== null;

  const activateServiceMedia = (
    service: (typeof services)[number],
    index: number,
    card: HTMLElement,
  ) => {
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    setActiveServiceMedia({
      index,
      title: service.title,
      media: service.media,
      anchorX: (cardCenterX - window.innerWidth / 2) * 0.12,
      anchorY: (cardCenterY - window.innerHeight / 2) * 0.08,
      rotation: index % 2 === 0 ? -0.65 : 0.65,
    });
  };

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
      navigation.style.setProperty("--gradient-shift-y", `${Math.sin(horizontalPhase * 0.53 + 0.8) * 5}px`);
      navigation.style.setProperty("--gradient-a", `hsl(${338 + Math.sin(colorPhase) * 12} 100% 61%)`);
      navigation.style.setProperty("--gradient-b", `hsl(${46 + Math.cos(colorPhase * 0.87) * 10} 100% 64%)`);
      navigation.style.setProperty("--gradient-c", `hsl(${184 + Math.sin(colorPhase * 0.72 + 1.2) * 14} 94% 54%)`);
      navigation.style.setProperty("--gradient-d", `hsl(${232 + Math.cos(colorPhase * 0.64 + 0.8) * 16} 94% 58%)`);
      navigation.style.setProperty("--gradient-e", `hsl(${70 + Math.sin(colorPhase * 0.55 + 2.1) * 8} 96% 72%)`);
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

  useEffect(() => {
    if (!isServiceMediaActive) return;

    const lockedScrollY = window.scrollY;
    const preventScroll = (event: Event) => event.preventDefault();
    const restoreScrollPosition = () => {
      if (Math.abs(window.scrollY - lockedScrollY) > 0.5) {
        window.scrollTo(0, lockedScrollY);
      }
    };
    const preventScrollKeys = (event: KeyboardEvent) => {
      if (event.key === " " && (event.target as HTMLElement | null)?.closest("button")) return;
      if (["ArrowDown", "ArrowUp", "End", "Home", "PageDown", "PageUp", " "].includes(event.key)) {
        event.preventDefault();
      }
    };

    document.documentElement.classList.add("service-media-open");
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("scroll", restoreScrollPosition, { passive: true });
    document.addEventListener("keydown", preventScrollKeys);

    return () => {
      document.documentElement.classList.remove("service-media-open");
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("scroll", restoreScrollPosition);
      document.removeEventListener("keydown", preventScrollKeys);
      restoreScrollPosition();
    };
  }, [isServiceMediaActive]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-black px-4 py-2 text-sm text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="pointer-events-none sticky top-4 z-[100] px-3 sm:px-4 lg:top-5 lg:px-5">
        <div ref={navRef} className="nav-shell pointer-events-auto mx-auto flex h-[68px] max-w-[1600px] items-center justify-between border border-black/80 px-5 md:px-8 lg:px-10">
          <a href="#top" className="font-display text-[29px] leading-none tracking-[-0.04em]" aria-label="Web and Wolf home">
            Web &amp; Wolf
          </a>
          <nav aria-label="Primary navigation" className="flex items-center gap-3 md:gap-8">
            <a className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block" href="#services">
              <span className="nav-link-label">Services</span>
            </a>
            <a className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block" href="#process">
              <span className="nav-link-label">Process</span>
            </a>
            <a
              className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-black px-4 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors hover:bg-black hover:text-white md:px-6"
              href="mailto:hello@webandwolf.com?subject=Estimate%20Request"
            >
              <span className="nav-button-content">Start a Project <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow /></span></span>
            </a>
          </nav>
        </div>
      </header>

      <ServiceMediaBackdrop active={activeServiceMedia} />

      <main id="main">
        <section id="top" className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-24 lg:px-12 lg:pt-28">
          <div className="hero-title-stage relative">
            <div className="hero-side-labels mb-7 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] md:absolute md:inset-x-0 md:top-1/2 md:z-20 md:mb-0 md:-translate-y-1/2 md:text-xs">
              <span>Product</span>
              <span>Marketing</span>
            </div>
            <h1 className="relative z-10 mx-auto max-w-[1000px] text-center font-display text-[clamp(4.1rem,8.1vw,8.25rem)] leading-[0.82] tracking-[-0.055em]">
              <span className="block">Strategic branding</span>
              <span className="block">and design for</span>
              <span className="block">consumer goods.</span>
            </h1>
          </div>

          <DraggableHeroGallery items={heroMedia} />
          <a href="#about" className="mt-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] md:mt-10">
            Explore the studio <span aria-hidden="true">↓</span>
          </a>
        </section>

        <AnimatedSectionRule />

        <WhatWeDoSection />

        <AnimatedSectionRule />

        <section className="overflow-hidden py-7 md:py-10" aria-label="Industries served">
          <div className="marquee flex w-max whitespace-nowrap font-display text-[clamp(3.4rem,6.5vw,7rem)] leading-none tracking-[-0.045em]">
            <IndustrySequence />
            <IndustrySequence hidden />
          </div>
        </section>

        <AnimatedSectionRule />

        <section id="services" className="relative mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <p className="eyebrow md:col-span-3">Built around the brief</p>
            <p className="font-display text-[clamp(2.6rem,4.6vw,5rem)] leading-[1.01] tracking-[-0.035em] md:col-span-9">
              We’re a full-service agency that crafts custom brand solutions. Whether that’s luxurious textural packaging, an immersive retail interior, a multi-faceted digital presence, or all of the above—every solution we offer is bespoke. This allows us to create exactly what you need, without anything you don’t.
            </p>
          </div>

          <ol className="mt-20 grid border-l border-t border-black/80 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
            {services.map((service, index) => (
              <li key={service.title} className={`relative min-h-[330px] border-b border-r border-black/80 md:min-h-[360px] ${activeServiceMedia?.index === index ? "z-[70]" : "z-0"}`}>
                <div
                  className={`service-card group relative flex h-full min-h-[330px] w-full cursor-pointer flex-col p-5 text-left transition-colors duration-300 md:min-h-[360px] md:p-6 ${activeServiceMedia?.index === index ? "is-active bg-black text-[var(--paper)]" : "hover:bg-black hover:text-[var(--paper)] focus-within:bg-black focus-within:text-[var(--paper)]"}`}
                  onPointerEnter={(event) => activateServiceMedia(service, index, event.currentTarget)}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setActiveServiceMedia(null);
                  }}
                >
                  <button
                    type="button"
                    className="absolute inset-0 z-0"
                    aria-label={`View ${service.title} media`}
                    aria-pressed={activeServiceMedia?.index === index}
                    onFocus={(event) => activateServiceMedia(service, index, event.currentTarget.parentElement!)}
                    onBlur={(event) => {
                      if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setActiveServiceMedia(null);
                    }}
                    onClick={(event) => activateServiceMedia(service, index, event.currentTarget.parentElement!)}
                  />
                  <span className="pointer-events-none relative z-10 flex items-start justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.12em]">{service.number}</span>
                    <button
                      type="button"
                      className={`service-close pointer-events-auto h-12 w-12 rounded-full border border-current transition-transform duration-500 group-hover:rotate-45 ${activeServiceMedia?.index === index ? "is-enabled rotate-45" : ""}`}
                      aria-label={`Close ${service.title} media`}
                      tabIndex={activeServiceMedia?.index === index ? 0 : -1}
                      onClick={(event) => {
                        event.stopPropagation();
                        if (activeServiceMedia?.index === index) setActiveServiceMedia(null);
                      }}
                    />
                  </span>
                  <span className="pointer-events-none relative z-10 mt-auto">
                    <span className="block font-display text-[30px] leading-[0.95] tracking-[-0.035em]">{service.title}</span>
                    <span className="mt-5 block text-sm leading-[1.45] opacity-70 transition-opacity group-hover:opacity-90">{service.body}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <StraightSectionRule />

        <section id="process">
          <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
            <div className="relative min-h-[440px] overflow-hidden md:min-h-[760px]">
              <img className="absolute inset-0 h-full w-full object-cover" src={`${imageBase}/3a2a515e-bc8e-4b45-a393-3145f39336ed/dead-work.jpg?format=1500w`} alt="a room with a wood floor and concrete wall, across the floor there are books and leaning on the wall are framed designs" loading="lazy" decoding="async" />
              <span className="absolute left-5 top-5 rounded-full bg-[var(--paper)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] md:left-8 md:top-8">Process</span>
            </div>
            <div className="flex flex-col justify-between px-5 py-16 sm:px-8 md:px-12 md:py-14 lg:px-16">
              <p className="font-display text-[clamp(3rem,5vw,6.25rem)] leading-[0.9] tracking-[-0.045em]">
                You know <em>your</em> brand. We know branding.
              </p>
              <div className="mt-20 grid gap-8 text-sm leading-[1.5] sm:grid-cols-2 md:mt-12 md:grid-cols-1 lg:grid-cols-2">
                <p>
                  To produce the best results, it's important that we work together in a partnership. If we took on the exploration of what your brand is about, and then came back and asked you to choose which design would perform best—that’s not a great use of our strengths.
                </p>
                <p className="text-black/65">
                  Clients have the greatest insights early in the creative process, at the concept stage, so that’s where we bring you in. We’ll strategize with you, and from that strategy, dive into market segment research, design, and planning.
                </p>
              </div>
            </div>
          </div>
        </section>

        <StraightSectionRule />

        <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="grid gap-8 pb-16 md:grid-cols-12 md:pb-24">
            <p className="eyebrow md:col-span-3">A good fit</p>
            <p className="font-display text-[clamp(2.8rem,5.2vw,5.8rem)] leading-[0.95] tracking-[-0.04em] md:col-span-9">
              For ambitious consumer brands that value clarity, character, and a genuinely collaborative process.
            </p>
          </div>
        </section>

        <AnimatedSectionRule />
      </main>

      <footer className="px-5 pb-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex min-h-[64vh] flex-col items-center justify-center py-20 text-center">
            <p className="eyebrow mb-10">Ready when you are</p>
            <h2 className="max-w-[1100px] font-display text-[clamp(4.5rem,10vw,10rem)] leading-[0.78] tracking-[-0.055em]">You’ll know us by our work.</h2>
            <a className="group mt-12 inline-flex min-h-14 items-center gap-4 rounded-full border border-black px-7 text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-black hover:text-white" href="mailto:hello@webandwolf.com?subject=Free%20Consultation&body=Let%20us%20know%20what%20services%20you're%20looking%20for%2C%20and%20we'll%20be%20in%20touch%20to%20schedule%20a%20complimentary%20initial%20consult.">
              Schedule a Free Consultation <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow /></span>
            </a>
          </div>
          <AnimatedSectionRule mode="continuous" />
          <div className="flex flex-col gap-4 py-5 text-[11px] font-semibold uppercase tracking-[0.08em] sm:flex-row sm:items-center sm:justify-between">
            <p>© Web &amp; Wolf LLC 2026</p>
            <div className="flex gap-5">
              <a className="hover:underline" href="https://www.instagram.com/webandwolf" target="_blank" rel="noreferrer">Instagram</a>
              <a className="hover:underline" href="https://webandwolf.com/privacy">Privacy Policy</a>
              <span aria-hidden="true">✽</span>
              <a className="hover:underline" href="https://webandwolf.com/tos">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
