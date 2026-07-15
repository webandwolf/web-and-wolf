import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, RefObject } from "react";
import { imageBase, industries, services } from "../content/siteContent";

const Arrow = () => <span aria-hidden="true">↗</span>;

type DraggableHeroImageProps = {
  className: string;
  src: string;
  alt: string;
  centerImageRef: RefObject<HTMLElement | null>;
  isCenter?: boolean;
};

type DragTransform = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  dragging: boolean;
};

function DraggableHeroImage({
  className,
  src,
  alt,
  centerImageRef,
  isCenter = false,
}: DraggableHeroImageProps) {
  const figureRef = useRef<HTMLElement | null>(null);
  const originRef = useRef({
    pointerX: 0,
    pointerY: 0,
    x: 0,
    y: 0,
    centerX: 0,
    lastPointerX: 0,
  });
  const [transform, setTransform] = useState<DragTransform>({
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
    dragging: false,
  });

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;

    const figure = figureRef.current;
    if (!figure) return;

    const rect = figure.getBoundingClientRect();
    originRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: transform.x,
      y: transform.y,
      centerX: rect.left + rect.width / 2,
      lastPointerX: event.clientX,
    };
    figure.setPointerCapture(event.pointerId);
    setTransform((current) => ({ ...current, dragging: true }));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!transform.dragging) return;

    const figure = figureRef.current;
    if (!figure) return;

    const origin = originRef.current;
    const deltaX = event.clientX - origin.pointerX;
    const deltaY = event.clientY - origin.pointerY;
    const centerX = origin.centerX + deltaX;
    const centerDistance = Math.abs(window.innerWidth / 2 - centerX);
    const proximity = Math.max(0, 1 - centerDistance / (window.innerWidth * 0.34));
    const centerHeight = centerImageRef.current?.offsetHeight ?? figure.offsetHeight;
    const maxScale = isCenter ? 1 : Math.max(1, centerHeight / figure.offsetHeight);
    const scale = 1 + (maxScale - 1) * proximity;
    const pointerVelocity = event.clientX - origin.lastPointerX;
    const rotation = Math.max(-2.4, Math.min(2.4, pointerVelocity * 0.16));

    origin.lastPointerX = event.clientX;
    setTransform({
      x: origin.x + deltaX,
      y: origin.y + deltaY,
      rotation,
      scale,
      dragging: true,
    });
  };

  const finishDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (!transform.dragging) return;
    if (figureRef.current?.hasPointerCapture(event.pointerId)) {
      figureRef.current.releasePointerCapture(event.pointerId);
    }
    setTransform((current) => ({ ...current, dragging: false, rotation: 0 }));
  };

  const style = {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0) rotate(${transform.rotation}deg) scale(${transform.scale})`,
    zIndex: transform.dragging ? 30 : Math.ceil(transform.scale * 10),
  } as CSSProperties;

  return (
    <figure
      ref={(node) => {
        figureRef.current = node;
        if (isCenter) centerImageRef.current = node;
      }}
      className={`${className} draggable-hero-image ${transform.dragging ? "is-dragging" : ""}`}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      aria-label={`${alt} Drag to reposition this image.`}
    >
      <img
        className="h-full w-full select-none object-cover"
        src={src}
        alt={alt}
        draggable="false"
        decoding="async"
        fetchPriority={isCenter ? "high" : "auto"}
      />
    </figure>
  );
}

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
  const centerImageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let animationFrame = 0;

    const updateNavigation = () => {
      const navigation = navRef.current;
      if (!navigation) return;

      const scrollY = window.scrollY;
      const strength = Math.min(1, scrollY / 120);
      navigation.dataset.scrolled = scrollY > 2 ? "true" : "false";
      navigation.style.setProperty("--gradient-strength", strength.toFixed(3));
      navigation.style.setProperty("--gradient-shift", `${scrollY * 0.11}px`);
      navigation.style.setProperty("--gradient-a", `hsl(${(335 + scrollY * 0.055) % 360} 100% 61%)`);
      navigation.style.setProperty("--gradient-b", `hsl(${(28 + scrollY * 0.075) % 360} 100% 58%)`);
      navigation.style.setProperty("--gradient-c", `hsl(${(220 + scrollY * 0.045) % 360} 100% 57%)`);
      navigation.style.setProperty("--gradient-d", `hsl(${(270 + scrollY * 0.065) % 360} 100% 62%)`);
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
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-black px-4 py-2 text-sm text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="pointer-events-none sticky top-3 z-50 px-3 sm:px-4 lg:top-4 lg:px-5">
        <div ref={navRef} className="nav-shell pointer-events-auto mx-auto flex h-[68px] max-w-[1600px] items-center justify-between border border-black/80 px-5 md:px-8 lg:px-10">
          <a href="#top" className="font-display text-[29px] leading-none tracking-[-0.04em]" aria-label="Web and Wolf home">
            Web &amp; Wolf
          </a>
          <nav aria-label="Primary navigation" className="flex items-center gap-3 md:gap-8">
            <a className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block" href="#services">
              Services
            </a>
            <a className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 md:block" href="#process">
              Process
            </a>
            <a className="hidden text-[12px] font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-55 sm:block" href="https://www.instagram.com/webandwolf" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a
              className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-black px-4 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors hover:bg-black hover:text-white md:px-6"
              href="mailto:hello@webandwolf.com?subject=Estimate%20Request"
            >
              Start a Project <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow /></span>
            </a>
          </nav>
        </div>
      </header>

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

          <div className="hero-images relative z-0 mt-5 grid grid-cols-12 items-end gap-3 md:-mt-2 md:gap-6">
            <DraggableHeroImage
              className="col-span-4 h-[32vw] max-h-[560px] min-h-[240px] overflow-hidden md:col-span-3 md:-ml-12"
              src={`${imageBase}/c4d03e47-98f0-463c-b31a-176ac074ca4d/top+view+window+light+v3.png?format=1500w`}
              alt="two wine bottles laying on a neutral background with shadows across them"
              centerImageRef={centerImageRef}
            />
            <DraggableHeroImage
              className="col-span-4 h-[43vw] max-h-[680px] min-h-[330px] overflow-hidden md:col-span-5 md:col-start-5"
              src={`${imageBase}/196486b1-2ec7-447d-878a-c5d2327e0239/zinverness_scifi.jpg?format=1500w`}
              alt="Colorful wine campaign artwork"
              centerImageRef={centerImageRef}
              isCenter
            />
            <DraggableHeroImage
              className="col-span-4 h-[32vw] max-h-[560px] min-h-[240px] overflow-hidden md:col-span-3 md:col-start-11 md:-mr-12"
              src={`${imageBase}/c0596f06-4a1b-4f22-a1be-03aa84ac7578/cairjn_web.jpg?format=1500w`}
              alt="Screenshot of the Cairjn winery website."
              centerImageRef={centerImageRef}
            />
          </div>
          <a href="#about" className="mt-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] md:mt-10">
            Explore the studio <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section id="about" className="border-y border-black/80">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 sm:px-8 md:grid-cols-12 md:gap-8 md:py-28 lg:px-12 lg:py-36">
            <div className="md:col-span-4">
              <p className="eyebrow">What we do</p>
              <p className="mt-12 max-w-xs text-sm font-medium leading-[1.45] md:mt-24">
                Everything, but only for the right clients.
              </p>
              <p className="mt-5 max-w-sm text-sm leading-[1.45] text-black/70">
                Our industry expertise allows us to provide you with novel, memorable approaches to design, branding, and marketing while still being practical. We can work within almost any constraint—except one. You have to trust us. In exchange, we will always explain the reasoning behind our proposed creative directions.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="aspect-[4/3] overflow-hidden bg-black">
                <img className="h-full w-full object-cover" src={`${imageBase}/44cde88b-695e-42a3-bcd7-941321def397/w%26wclips.gif?format=1500w`} alt="Fast-moving slideshow of a dozen different design and marketing projects completed by Web & Wolf." loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-b border-black/80 py-7 md:py-10" aria-label="Industries served">
          <div className="marquee flex w-max whitespace-nowrap font-display text-[clamp(3.4rem,6.5vw,7rem)] leading-none tracking-[-0.045em]">
            <IndustrySequence />
            <IndustrySequence hidden />
          </div>
        </section>

        <section id="services" className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <p className="eyebrow md:col-span-3">Built around the brief</p>
            <p className="font-display text-[clamp(2.6rem,4.6vw,5rem)] leading-[1.01] tracking-[-0.035em] md:col-span-9">
              We’re a full-service agency that crafts custom brand solutions. Whether that’s luxurious textural packaging, an immersive retail interior, a multi-faceted digital presence, or all of the above—every solution we offer is bespoke. This allows us to create exactly what you need, without anything you don’t.
            </p>
          </div>

          <ol className="mt-20 grid border-l border-t border-black/80 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
            {services.map((service) => (
              <li key={service.title} className="service-card group flex min-h-[330px] flex-col border-b border-r border-black/80 p-5 transition-colors duration-300 hover:bg-black hover:text-[var(--paper)] md:min-h-[360px] md:p-6">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.12em]">{service.number}</span>
                  <span aria-hidden="true" className="service-mark h-12 w-12 rounded-full border border-current transition-transform duration-500 group-hover:rotate-45" />
                </div>
                <div className="mt-auto">
                  <h2 className="font-display text-[30px] leading-[0.95] tracking-[-0.035em]">{service.title}</h2>
                  <p className="mt-5 text-sm leading-[1.45] opacity-70 transition-opacity group-hover:opacity-90">{service.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="process" className="border-y border-black/80">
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

        <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="grid gap-8 border-b border-black/80 pb-16 md:grid-cols-12 md:pb-24">
            <p className="eyebrow md:col-span-3">A good fit</p>
            <p className="font-display text-[clamp(2.8rem,5.2vw,5.8rem)] leading-[0.95] tracking-[-0.04em] md:col-span-9">
              For ambitious consumer brands that value clarity, character, and a genuinely collaborative process.
            </p>
          </div>
        </section>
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
          <div className="flex flex-col gap-4 border-t border-black/80 py-5 text-[11px] font-semibold uppercase tracking-[0.08em] sm:flex-row sm:items-center sm:justify-between">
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
