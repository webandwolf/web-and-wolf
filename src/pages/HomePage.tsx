import { useEffect, useState } from "react";
import AnimatedSectionRule, { StraightSectionRule } from "../components/AnimatedSectionRule";
import DraggableHeroGallery from "../components/DraggableHeroGallery";
import ServiceMediaBackdrop from "../components/ServiceMediaBackdrop";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import WhatWeDoSection from "../components/WhatWeDoSection";
import type { ActiveServiceMedia } from "../components/ServiceMediaBackdrop";
import { useSiteContent } from "../content/SiteContentProvider";
import type { ServiceContent } from "../content/models";
import { usePageMetadata } from "../content/usePageMetadata";

function IndustrySequence({ industries, hidden = false }: { industries: string[]; hidden?: boolean }) {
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
  const { content } = useSiteContent();
  const { homepage, services, settings } = content;
  const [activeServiceMedia, setActiveServiceMedia] = useState<ActiveServiceMedia | null>(null);
  const isServiceMediaActive = activeServiceMedia !== null;
  usePageMetadata(homepage.seo, settings.identity.siteName);

  const activateServiceMedia = (
    service: ServiceContent,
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
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-[var(--paper)] transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <SiteHeader />

      <ServiceMediaBackdrop active={activeServiceMedia} />

      <main id="main">
        {homepage.hero.visible ? <section id="top" className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-24 lg:px-12 lg:pt-28">
          <div className="hero-title-stage relative">
            <div className="hero-side-labels mb-7 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] md:absolute md:inset-x-0 md:top-1/2 md:z-20 md:mb-0 md:-translate-y-1/2 md:text-xs">
              <span>{homepage.hero.sideLabels.left}</span>
              <span>{homepage.hero.sideLabels.right}</span>
            </div>
            <h1 className="relative z-10 mx-auto max-w-[1000px] text-center font-display text-[clamp(4.1rem,8.1vw,8.25rem)] leading-[0.82] tracking-[-0.055em]">
              {homepage.hero.headlineLines.map((line) => <span className="block" key={line}>{line}</span>)}
            </h1>
          </div>

          <DraggableHeroGallery items={homepage.hero.media} />
          <a href={homepage.hero.exploreLink.url} className="mt-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] md:mt-10">
            {homepage.hero.exploreLink.label} <span aria-hidden="true">↓</span>
          </a>
        </section> : null}

        <AnimatedSectionRule />

        {homepage.whatWeDo.visible ? <WhatWeDoSection content={homepage.whatWeDo} /> : null}

        <AnimatedSectionRule />

        <section className="overflow-hidden py-7 md:py-10" aria-label="Industries served">
          <div className="marquee flex w-max whitespace-nowrap font-display text-[clamp(3.4rem,6.5vw,7rem)] leading-none tracking-[-0.045em]">
            <IndustrySequence industries={homepage.industries} />
            <IndustrySequence industries={homepage.industries} hidden />
          </div>
        </section>

        <AnimatedSectionRule />

        {homepage.servicesIntro.visible ? <section id="services" className="relative mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <p className="eyebrow md:col-span-3">{homepage.servicesIntro.eyebrow}</p>
            <p className="font-display text-[clamp(2.6rem,4.6vw,5rem)] leading-[1.01] tracking-[-0.035em] md:col-span-9">
              {homepage.servicesIntro.introduction}
            </p>
          </div>

          <ol className="mt-20 grid border-l border-t border-[var(--line-strong)] sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
            {services.map((service, index) => (
              <li key={service.title} className={`relative min-h-[330px] border-b border-r border-[var(--line-strong)] md:min-h-[360px] ${activeServiceMedia?.index === index ? "z-[70]" : "z-0"}`}>
                <div
                  className={`service-card group relative flex h-full min-h-[330px] w-full cursor-pointer flex-col p-5 text-left transition-colors duration-300 md:min-h-[360px] md:p-6 ${activeServiceMedia?.index === index ? "is-active bg-[var(--ink)] text-[var(--paper)]" : "hover:bg-[var(--ink)] hover:text-[var(--paper)] focus-within:bg-[var(--ink)] focus-within:text-[var(--paper)]"}`}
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
                    <span className="mt-5 block text-sm leading-[1.45] opacity-70 transition-opacity group-hover:opacity-90">{service.description}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </section> : null}

        <StraightSectionRule />

        {homepage.process.visible ? <section id="process">
          <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
            <div className="relative min-h-[440px] overflow-hidden md:min-h-[760px]">
              {homepage.process.media.kind === "image" ? <img className="absolute inset-0 h-full w-full object-cover" src={homepage.process.media.src} alt={homepage.process.media.alt} style={{ objectPosition: homepage.process.media.objectPosition }} loading="lazy" decoding="async" /> : <video className="absolute inset-0 h-full w-full object-cover" src={homepage.process.media.src} poster={homepage.process.media.poster} autoPlay muted loop playsInline aria-label={homepage.process.media.alt} />}
              <span className="absolute left-5 top-5 rounded-full bg-[var(--paper)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] md:left-8 md:top-8">{homepage.process.eyebrow}</span>
            </div>
            <div className="flex flex-col justify-between px-5 py-16 sm:px-8 md:px-12 md:py-14 lg:px-16">
              <p className="font-display text-[clamp(3rem,5vw,6.25rem)] leading-[0.9] tracking-[-0.045em]">
                {homepage.process.headingPrefix}<em>{homepage.process.headingEmphasis}</em>{homepage.process.headingSuffix}
              </p>
              <div className="mt-20 grid gap-8 text-sm leading-[1.5] sm:grid-cols-2 md:mt-12 md:grid-cols-1 lg:grid-cols-2">
                {homepage.process.body.map((paragraph, index) => <p className={index > 0 ? "text-[var(--ink-muted)]" : undefined} key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </div>
        </section> : null}

        <StraightSectionRule />

        {homepage.goodFit.visible ? <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="grid gap-8 pb-16 md:grid-cols-12 md:pb-24">
            <p className="eyebrow md:col-span-3">{homepage.goodFit.eyebrow}</p>
            <p className="font-display text-[clamp(2.8rem,5.2vw,5.8rem)] leading-[0.95] tracking-[-0.04em] md:col-span-9">
              {homepage.goodFit.statement}
            </p>
          </div>
        </section> : null}

        <AnimatedSectionRule />
      </main>

      <SiteFooter />
    </div>
  );
}
