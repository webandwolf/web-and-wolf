const imageBase =
  "https://images.squarespace-cdn.com/content/v1/664fda580b885632d33487c9";

const services = [
  {
    number: "01",
    title: "Brand Identity & Voice",
    body: "A brand is more than a logo or style. We shape the relationship between your product and the people it is made for—across every channel.",
  },
  {
    number: "02",
    title: "Digital Presence",
    body: "Websites, interface design, and experience consulting built to make your brand feel as considered online as it does in person.",
  },
  {
    number: "03",
    title: "Packaging",
    body: "Packaging that works beautifully in a customer’s hands, on a retail shelf, and in the split second of an ecommerce scroll.",
  },
  {
    number: "04",
    title: "Social Media",
    body: "Audience-aware content systems that combine customer service, brand building, organic storytelling, and smart paid support.",
  },
  {
    number: "05",
    title: "Audience Targeting",
    body: "Deep category and market research that finds the clearest, most memorable position for your brand to own.",
  },
  {
    number: "06",
    title: "Product Visuals",
    body: "Art-directed lifestyle photography and photorealistic rendering that give every product the world it deserves.",
  },
  {
    number: "07",
    title: "Branded Environments",
    body: "Physical spaces that extend your identity into a cohesive, memorable experience for customers and teams.",
  },
  {
    number: "08",
    title: "Advertising & Promotions",
    body: "Multi-channel campaigns made to resonate wherever your audience is listening, watching, driving, or discovering.",
  },
];

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-black px-4 py-2 text-sm text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-black/80 bg-[var(--paper)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 md:px-8 lg:px-12">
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
              Start a project <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow /></span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24 lg:px-12 lg:pt-28">
          <div className="mb-7 flex items-end justify-between text-[11px] font-semibold uppercase tracking-[0.12em] md:mb-10 md:text-xs">
            <span>Product</span>
            <span>Branding · Design</span>
            <span>Marketing</span>
          </div>
          <h1 className="relative z-10 mx-auto max-w-[1180px] text-center font-display text-[clamp(4.2rem,9.3vw,9.25rem)] leading-[0.78] tracking-[-0.055em]">
            Strategic branding and design for consumer goods.
          </h1>

          <div className="hero-images relative z-0 -mt-2 grid grid-cols-12 items-end gap-3 md:-mt-7 md:gap-6">
            <figure className="col-span-4 h-[32vw] max-h-[560px] min-h-[240px] overflow-hidden md:col-span-3 md:-ml-12">
              <img className="h-full w-full object-cover" src={`${imageBase}/c4d03e47-98f0-463c-b31a-176ac074ca4d/top+view+window+light+v3.png?format=1500w`} alt="Two wine bottles on a neutral background with window shadows" />
            </figure>
            <figure className="col-span-4 h-[43vw] max-h-[680px] min-h-[330px] overflow-hidden md:col-span-5 md:col-start-5">
              <img className="h-full w-full object-cover" src={`${imageBase}/196486b1-2ec7-447d-878a-c5d2327e0239/zinverness_scifi.jpg?format=1500w`} alt="Colorful wine campaign artwork" />
            </figure>
            <figure className="col-span-4 h-[32vw] max-h-[560px] min-h-[240px] overflow-hidden md:col-span-3 md:col-start-11 md:-mr-12">
              <img className="h-full w-full object-cover" src={`${imageBase}/c0596f06-4a1b-4f22-a1be-03aa84ac7578/cairjn_web.jpg?format=1500w`} alt="Cairjn winery website and packaging system" />
            </figure>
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
                Our industry expertise lets us deliver memorable creative work without losing sight of what has to function in the real world. We can work within almost any constraint—except one. You have to trust us.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="aspect-[4/3] overflow-hidden bg-black">
                <img className="h-full w-full object-cover" src={`${imageBase}/44cde88b-695e-42a3-bcd7-941321def397/w%26wclips.gif?format=1500w`} alt="A rotating selection of Web & Wolf branding and marketing projects" />
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-b border-black/80 py-7 md:py-10" aria-label="Industries served">
          <div className="marquee flex w-max whitespace-nowrap font-display text-[clamp(3.4rem,6.5vw,7rem)] leading-none tracking-[-0.045em]">
            <span className="pr-8">Wine · Hospitality · Cannabis · Beer · Fine Foods · Personal Care ·</span>
            <span aria-hidden="true" className="pr-8">Wine · Hospitality · Cannabis · Beer · Fine Foods · Personal Care ·</span>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <p className="eyebrow md:col-span-3">Built around the brief</p>
            <p className="font-display text-[clamp(2.6rem,4.6vw,5rem)] leading-[1.01] tracking-[-0.035em] md:col-span-9">
              We’re a full-service agency that crafts custom brand solutions. Every engagement is bespoke, so you get exactly what you need—without anything you don’t.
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
              <img className="absolute inset-0 h-full w-full object-cover" src={`${imageBase}/3a2a515e-bc8e-4b45-a393-3145f39336ed/dead-work.jpg?format=1500w`} alt="Framed design work arranged in a studio" />
              <span className="absolute left-5 top-5 rounded-full bg-[var(--paper)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] md:left-8 md:top-8">Process</span>
            </div>
            <div className="flex flex-col justify-between px-5 py-16 sm:px-8 md:px-12 md:py-14 lg:px-16">
              <p className="font-display text-[clamp(3rem,5vw,6.25rem)] leading-[0.9] tracking-[-0.045em]">
                You know <em>your</em> brand. We know branding.
              </p>
              <div className="mt-20 grid gap-8 text-sm leading-[1.5] sm:grid-cols-2 md:mt-12 md:grid-cols-1 lg:grid-cols-2">
                <p>
                  The strongest work happens through partnership. Your greatest insights matter most at the concept stage, so that’s exactly where we bring you in.
                </p>
                <p className="text-black/65">
                  Together we set the strategy. Then we dive into the category, research the market, design with purpose, and explain the thinking behind every direction.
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
            <a className="group mt-12 inline-flex min-h-14 items-center gap-4 rounded-full border border-black px-7 text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-black hover:text-white" href="mailto:hello@webandwolf.com?subject=Free%20Consultation">
              Schedule a free consultation <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow /></span>
            </a>
          </div>
          <div className="flex flex-col gap-4 border-t border-black/80 py-5 text-[11px] font-semibold uppercase tracking-[0.08em] sm:flex-row sm:items-center sm:justify-between">
            <p>© Web &amp; Wolf LLC 2026</p>
            <div className="flex gap-5">
              <a className="hover:underline" href="https://www.instagram.com/webandwolf" target="_blank" rel="noreferrer">Instagram</a>
              <a className="hover:underline" href="https://webandwolf.com/privacy">Privacy</a>
              <a className="hover:underline" href="https://webandwolf.com/tos">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
