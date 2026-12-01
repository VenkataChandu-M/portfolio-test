import { ArrowUpRight } from "lucide-react";
import { profile, projects } from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import ProjectCover from "../ui/ProjectCover";
import { GithubIcon } from "../ui/BrandIcons";
import { Reveal } from "../ui/Reveal";

function TechTags({ items, compact = false }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-full border border-line bg-white/[0.02] font-mono uppercase tracking-[0.1em] text-muted ${
            compact ? "px-2 py-1 text-[7px]" : "px-2.5 py-1 text-[8px]"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const featured = projects.find((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section
      id="work"
      className="section-pad relative overflow-hidden border-t border-line/60"
      aria-labelledby="work-title"
    >
      <div
        className="pointer-events-none absolute right-0 top-20 h-[520px] w-[520px] rounded-full bg-lime/[0.035] blur-[150px]"
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        <SectionHeading
          id="work"
          index="03"
          eyebrow="Selected Work"
          title={
            <>
              Ideas, shaped into{" "}
              <span className="font-serif font-normal italic text-lime">interfaces.</span>
            </>
          }
          description="A selection of concept builds exploring how full-stack engineering and applied AI can make everyday tools feel more considered."
        />

        {featured ? (
          <Reveal className="mt-14 lg:mt-20">
            <SpotlightCard
              as="article"
              className="group relative overflow-hidden rounded-[2rem] border border-line bg-surface/60 p-2 transition-colors duration-500 hover:border-lime/25 sm:p-3"
            >
              <div className="relative z-10 grid overflow-hidden rounded-[1.55rem] border border-white/[0.05] bg-night lg:grid-cols-[0.9fr_1.1fr]">
                <div className="order-2 flex flex-col justify-between p-6 sm:p-8 lg:order-1 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-lime">
                        {featured.index} / Featured build
                      </span>
                      <span className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                        {featured.status}
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-[clamp(2.7rem,4.4vw,4.2rem)] font-medium leading-none tracking-[-0.045em] text-ink">
                      {featured.title}
                    </h3>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {featured.category}
                    </p>
                    <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                      {featured.description}
                    </p>
                    <div className="mt-6">
                      <TechTags items={featured.tech} />
                    </div>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {featured.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 rounded-xl border border-line/70 bg-white/[0.015] px-3 py-2 text-[11px] text-muted"
                        >
                          <span className="size-1 shrink-0 rounded-full bg-lime" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${featured.title} on GitHub`}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-lime/30 hover:text-lime"
                    >
                      <GithubIcon className="size-4" />
                      GitHub
                    </a>
                    <a
                      href={featured.demo}
                      title="Live demo available on request"
                      aria-label={`Request a live demo of ${featured.title}`}
                      className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-white"
                    >
                      Live demo
                      <ArrowUpRight className="size-3.5" />
                    </a>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/80 sm:ml-auto">
                      Demo on request
                    </span>
                  </div>
                </div>

                <div className="order-1 flex min-h-[300px] overflow-hidden border-b border-white/[0.05] bg-[#070a06] p-2 sm:p-3 lg:order-2 lg:min-h-[500px] lg:border-b-0 lg:border-l">
                  <div className="flex-1 transition-transform duration-700 ease-out group-hover:scale-[1.01]">
                    <ProjectCover variant={featured.cover} />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ) : null}

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:gap-6">
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={0.08 + index * 0.06}>
              <SpotlightCard
                as="article"
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface/60 p-2 transition-colors duration-500 hover:border-lime/25 sm:p-2.5"
              >
                <div className="flex h-[300px] overflow-hidden rounded-[1.35rem] border border-white/[0.05] bg-[#070a06] p-2 sm:h-[330px]">
                  <div className="flex-1 transition-transform duration-700 ease-out group-hover:scale-[1.015]">
                    <ProjectCover variant={project.cover} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-lime">
                      {project.index} / {project.category}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-medium tracking-[-0.035em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4">
                    <TechTags items={project.tech} compact />
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/80 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-lime/30 hover:text-ink"
                    >
                      <GithubIcon className="size-3" />
                      GitHub
                    </a>
                    <a
                      href={project.demo}
                      title="Live demo available on request"
                      aria-label={`Request a live demo of ${project.title}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-lime/20 bg-lime/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-lime transition-colors hover:bg-lime hover:text-black"
                    >
                      Live demo
                      <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-muted">
            Every build starts as a concept. These are the ones that made it to the screen.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-lime"
          >
            More experiments on GitHub
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
