import Reveal from "./components/Reveal";
import SiteNav from "./components/SiteNav";

const DONATE = "https://givebutter.com/98FzY6";
const EMAIL = "info@malamafoundation.org";

const ArrowR = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Dot = () => <span className="mx-2 text-lime-dim">·</span>;

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-field fade-edges" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28">
        <div>
          <p className="eyebrow rise" style={{ animationDelay: "0ms" }}>
            501(c)(3) Nonprofit <Dot /> Education <Dot /> Research
          </p>
          <h1 className="display rise mt-6 text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[4.1rem]" style={{ animationDelay: "90ms" }}>
            Climate solutions scale on
            <br className="hidden sm:block" /> people, <em>not just projects.</em>
          </h1>
          <p className="rise mt-7 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base" style={{ animationDelay: "180ms" }}>
            Mālama Foundation invests in the skilled operators, open measurement,
            and shared infrastructure that credible climate work depends on. We
            bridge science, technology, and place-based stewardship so solutions
            reach planetary scale without losing local accountability.
          </p>

          <blockquote className="rise mt-8 max-w-xl border-l-2 border-lime/70 pl-5 font-serif text-[15px] italic leading-relaxed text-cream/90 sm:text-[17px]" style={{ animationDelay: "260ms" }}>
            Most climate funding buys projects. The harder, more durable work is
            building the people and systems that outlast any single project.
          </blockquote>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "340ms" }}>
            <a href={DONATE} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-base hover:bg-cream">
              Support Our Work <ArrowR />
            </a>
            <a href="#mission"
               className="inline-flex items-center gap-2 rounded-full border border-border-mid px-6 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-cream hover:border-lime hover:text-lime">
              Why We Exist
            </a>
          </div>

          <div className="rise mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint" style={{ animationDelay: "420ms" }}>
            <span>Open MRV standards</span>
            <span>Field-based training</span>
            <span>Decentralized networks</span>
          </div>
        </div>

        <div className="rise" style={{ animationDelay: "300ms" }}>
          <div className="rounded-xl border border-border-mid bg-surface/80 p-6 backdrop-blur-sm sm:p-7">
            <div className="flex items-center justify-between border-b border-border-soft pb-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-lime">
                ◆ Where support goes
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                FY 2026
              </span>
            </div>
            <ul className="mt-5 space-y-5">
              {[
                ["Workforce training", "Practitioners, technologists, and land stewards trained in-region.", "Education"],
                ["Open research", "Low-cost measurement and validation studies, published open-access.", "R&D"],
                ["Network infrastructure", "Shared standards and tools that stay usable after funding ends.", "Coordination"],
              ].map(([title, body, tag]) => (
                <li key={title as string} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[14px] font-medium text-cream">{title}</p>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">{tag}</span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg bg-surface-2 p-4">
              <p className="font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-faint">
                We measure success by skills retained locally, systems left running,
                and trust built through verification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  const gaps = [
    "Skilled local operators and technicians",
    "Open, trusted measurement and verification",
    "Early-stage research-to-deployment pathways",
    "Shared infrastructure for coordination",
  ];
  return (
    <section id="mission" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal><p className="eyebrow">01 — Why we exist</p></Reveal>
      <div className="mt-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <h2 className="display text-3xl sm:text-[2.6rem]">
            Climate solutions fail to scale not for lack of ideas, but for lack of <em>capacity.</em>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-[15px] leading-relaxed text-muted">
            The bottleneck is rarely the technology. It is the missing layer
            underneath it. Four gaps slow nearly every credible effort:
          </p>
          <ul className="mt-6 divide-y divide-border-soft border-y border-border-soft">
            {gaps.map((g, i) => (
              <li key={g} className="flex items-center gap-4 py-4">
                <span className="font-mono text-[11px] text-lime-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] text-cream">{g}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] leading-relaxed text-cream/90">
            Mālama Foundation closes these gaps by investing in people, systems,
            and knowledge. We accelerate credible solutions at planetary scale
            while keeping accountability where the work actually happens: on the
            ground, with the people doing it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function WhatWeDo() {
  const pillars = [
    { t: "Education & Workforce Training", d: "Preparing the next generation of climate practitioners, technologists, and land stewards through field-based programs.", tags: ["Curriculum", "Fellowships", "Workshops"] },
    { t: "Research & Development", d: "Applied research that moves climate solutions from theory to deployment, published in the open.", tags: ["Open MRV", "Low-cost measurement", "Validation studies"] },
    { t: "Decentralized Network Development", d: "Stewarding a network of projects, researchers, and practitioners around shared standards and infrastructure.", tags: ["Network standards", "Shared tools", "Knowledge exchange"] },
  ];
  return (
    <section className="border-y border-border-soft bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal><p className="eyebrow">02 — What we do</p></Reveal>
        <Reveal delay={80}>
          <h2 className="display mt-6 max-w-2xl text-3xl sm:text-[2.4rem]">
            Three functions, one <em>pipeline.</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal as="article" key={p.t} delay={i * 90} className="card flex flex-col rounded-xl p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime-dim">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-serif text-[1.4rem] leading-tight text-cream">{p.t}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{p.d}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border-soft px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  const areas = [
    { t: "Regenerative Land & Agroecology", d: "Land-based carbon sequestration, soil restoration, and climate-resilient food systems." },
    { t: "Circular Systems & Biomass Utilization", d: "Waste-to-value, biochar, and local economic resilience built on residual streams." },
    { t: "Low-Carbon Industry Enablement", d: "SME transition, verifiable processes, and practical decarbonization pathways." },
    { t: "Open Climate Infrastructure", d: "Shared tools, open standards, and decentralized coordination across the field." },
  ];
  return (
    <section id="programs" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal><p className="eyebrow">03 — Program areas</p></Reveal>
      <Reveal delay={80}>
        <h2 className="display mt-6 max-w-2xl text-3xl sm:text-[2.4rem]">
          Where the work <em>lands.</em>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border-soft bg-border-soft sm:grid-cols-2">
        {areas.map((a, i) => (
          <Reveal key={a.t} delay={(i % 2) * 90} className="group bg-surface p-8 transition-colors hover:bg-surface-2 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-[11px] text-lime-dim">{String(i + 1).padStart(2, "0")}</span>
              <ArrowR className="text-faint transition-colors group-hover:text-lime" />
            </div>
            <h3 className="mt-5 font-serif text-[1.5rem] leading-tight text-cream">{a.t}</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{a.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Initiatives() {
  const items = [
    { t: "Mālama Climate Fellowship", d: "A cohort-based program for practitioners, researchers, and technologists.", points: ["Mentorship from domain experts", "Field-based learning", "Implementation grants"] },
    { t: "Open Research Program", d: "Applied research, pilots, and validation studies, in the open.", points: ["Open-access publications", "Field pilots and datasets", "University collaboration"] },
    { t: "Community Training", d: "Hands-on workshops for land stewards and local organizations.", points: ["Region-specific curriculum", "Train-the-trainer model", "Ongoing field support"] },
  ];
  return (
    <section id="initiatives" className="border-y border-border-soft bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal><p className="eyebrow">04 — Flagship initiatives</p></Reveal>
        <Reveal delay={80}>
          <h2 className="display mt-6 max-w-2xl text-3xl sm:text-[2.4rem]">
            Programs that <em>compound.</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal as="article" key={it.t} delay={i * 90} className="card flex flex-col rounded-xl p-7">
              <h3 className="font-serif text-[1.45rem] leading-tight text-cream">{it.t}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{it.d}</p>
              <ul className="mt-6 space-y-3 border-t border-border-soft pt-5">
                {it.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[13.5px] text-cream/90">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  const measures = [
    ["Skills", "Transferred and retained locally"],
    ["Systems", "That remain usable after funding ends"],
    ["Knowledge", "That can be reused across regions"],
    ["Trust", "Built through transparency and verification"],
  ];
  return (
    <section id="impact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal><p className="eyebrow">05 — Impact philosophy</p></Reveal>
      <Reveal delay={80}>
        <h2 className="display mt-6 max-w-2xl text-3xl sm:text-[2.4rem]">
          We measure success beyond <em>carbon outcomes.</em>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {measures.map(([k, v], i) => (
          <Reveal key={k} delay={i * 80} className="card rounded-xl p-7">
            <p className="font-serif text-[2rem] leading-none text-lime">{k}</p>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">{v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function GetInvolved() {
  const ways = [
    { t: "Support", d: "Fund education, training, and open research.", cta: "Donate now", href: DONATE, primary: true, ext: true },
    { t: "Collaborate", d: "Partner on research, curriculum, or pilots.", cta: "Reach out", href: `mailto:${EMAIL}?subject=Collaboration%20with%20M%C4%81lama%20Foundation`, ext: false },
    { t: "Learn", d: "Access open resources and join programs.", cta: "Get in touch", href: `mailto:${EMAIL}?subject=Programs%20%26%20Resources`, ext: false },
  ];
  return (
    <section id="involved" className="border-t border-border-soft bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal><p className="eyebrow">06 — Get involved</p></Reveal>
        <Reveal delay={80}>
          <h2 className="display mt-6 max-w-2xl text-3xl sm:text-[2.6rem]">
            Build the layer climate work <em>runs on.</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ways.map((w, i) => (
            <Reveal as="article" key={w.t} delay={i * 90}
              className={`flex flex-col rounded-xl p-8 ${w.primary ? "bg-lime text-base" : "card"}`}>
              <h3 className={`font-serif text-2xl ${w.primary ? "text-base" : "text-cream"}`}>{w.t}</h3>
              <p className={`mt-3 flex-1 text-[14px] leading-relaxed ${w.primary ? "text-base/75" : "text-muted"}`}>{w.d}</p>
              <a
                href={w.href}
                {...(w.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] ${
                  w.primary ? "text-base hover:opacity-70" : "text-lime hover:text-cream"
                }`}
              >
                {w.cta} <ArrowR />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border-soft">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl text-cream">Mālama Foundation</p>
            <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted">
              Education, training, and open research for carbon sequestration and
              ecological resilience through decentralized climate networks.
            </p>
          </div>
          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-muted">
              <li><a href="#mission" className="hover:text-cream">Why we exist</a></li>
              <li><a href="#programs" className="hover:text-cream">Program areas</a></li>
              <li><a href="#initiatives" className="hover:text-cream">Initiatives</a></li>
              <li><a href="#impact" className="hover:text-cream">Impact</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-muted">
              <li><a href={`mailto:${EMAIL}`} className="hover:text-cream">{EMAIL}</a></li>
              <li>
                <a href={DONATE} target="_blank" rel="noopener noreferrer" className="text-lime hover:text-cream">
                  Support us →
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="rule my-10" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
            © {new Date().getFullYear()} Mālama Foundation · A registered 501(c)(3) nonprofit
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
            Measured, not estimated.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <Mission />
        <WhatWeDo />
        <Programs />
        <Initiatives />
        <Impact />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
