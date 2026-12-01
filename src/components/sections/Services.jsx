import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Layers,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";
import { services } from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import { Reveal } from "../ui/Reveal";

const iconMap = {
  layers: Layers,
  brain: BrainCircuit,
  monitor: MonitorSmartphone,
  sparkles: Sparkles,
};

const processSteps = ["Discover", "Design", "Build", "Ship"];

export default function Services() {
  return (
    <section
      id="services"
      className="section-pad relative overflow-hidden border-t border-line/60"
      aria-labelledby="services-title"
    >
      <div className="shell relative z-10">
        <SectionHeading
          id="services"
          index="05"
          eyebrow="What I Do"
          title={
            <>
              From interface to{" "}
              <span className="font-serif font-normal italic text-lime">intelligence.</span>
            </>
          }
          description="From first sketch to shipped product — a focused set of ways to turn an idea into something real."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:gap-5">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            const isFeatured = service.featured;

            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <SpotlightCard
                  as="a"
                  href="#contact"
                  aria-label={`Discuss ${service.title}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                    isFeatured
                      ? "border-lime bg-lime text-black hover:shadow-[0_24px_70px_-30px_rgba(201,255,77,0.45)]"
                      : "border-line bg-surface/60 text-ink hover:border-lime/25 hover:shadow-[0_24px_70px_-40px_rgba(0,0,0,0.9)]"
                  }`}
                >
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span
                      className={`grid size-12 place-items-center rounded-2xl ${
                        isFeatured
                          ? "bg-black/10 text-black"
                          : "border border-white/[0.06] bg-white/[0.03] text-lime"
                      }`}
                    >
                      <Icon className="size-5" strokeWidth={1.7} />
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isFeatured ? "text-black/60" : "text-muted/80"
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3
                      className={`max-w-sm font-display text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-[1.75rem] ${
                        isFeatured ? "text-black" : "text-ink"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-md text-sm leading-relaxed ${
                        isFeatured ? "text-black/65" : "text-muted"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <ul className="relative z-10 mt-6 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className={`rounded-full border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] ${
                          isFeatured
                            ? "border-black/15 bg-black/[0.04] text-black/65"
                            : "border-line bg-white/[0.02] text-muted"
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`relative z-10 mt-8 flex items-center justify-between gap-3 border-t pt-4 ${
                      isFeatured ? "border-black/10" : "border-line"
                    }`}
                  >
                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                        isFeatured ? "text-black/65" : "text-muted"
                      }`}
                    >
                      Start a project
                    </span>
                    <span
                      className={`grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isFeatured
                          ? "bg-black text-lime"
                          : "border border-line text-muted group-hover:border-lime/30 group-hover:text-lime"
                      }`}
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface/40">
          <div className="grid sm:grid-cols-4">
            {processSteps.map((step, index) => (
              <div
                key={step}
                className={`flex items-center gap-3 p-4 ${
                  index !== 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""
                }`}
              >
                <span className="font-mono text-[9px] text-lime">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-ink">{step}</span>
                {index < processSteps.length - 1 ? (
                  <ArrowRight className="ml-auto hidden size-3.5 text-muted/40 sm:block" />
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-muted">
            Not sure where your idea fits? Start with a conversation.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-lime"
          >
            Let's scope it together
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
