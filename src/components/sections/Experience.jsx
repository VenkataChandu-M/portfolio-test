import {
  ArrowUpRight,
  BadgeCheck,
  GitPullRequest,
  GraduationCap,
  ScrollText,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { journey } from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const typeIcons = {
  education: GraduationCap,
  hackathon: Trophy,
  opensource: GitPullRequest,
  achievement: BadgeCheck,
  certification: ScrollText,
};

const miniStats = [
  { value: "0", label: "Invented metrics" },
  { value: "05", label: "Milestones mapped" },
  { value: "∞", label: "Room to grow" },
];

export default function Experience() {
  return (
    <section
      id="journey"
      className="section-pad relative overflow-hidden border-t border-line/60"
      aria-labelledby="journey-title"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-[420px] w-[420px] rounded-full bg-violet/[0.035] blur-[140px]"
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        <SectionHeading
          id="journey"
          index="04"
          eyebrow="Experience & Achievements"
          title={
            <>
              Still early.{" "}
              <span className="font-serif font-normal italic text-lime">Already building.</span>
            </>
          }
          description="The academic path, hands-on experiments, and the milestones — documented honestly and updated only when verified."
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-6 sm:p-8">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-lime/[0.07] blur-[70px]"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 grid size-11 place-items-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                    <ShieldCheck className="size-5" />
                  </span>
                  <h3 className="relative z-10 mt-6 font-display text-2xl font-medium tracking-[-0.03em] text-ink">
                    Only the real thing.
                  </h3>
                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-muted">
                    This timeline only lists verified details. Placeholders mark items waiting
                    on confirmation — no invented metrics, no padded résumé.
                  </p>
                  <a
                    href="#contact"
                    className="group relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-medium text-lime"
                  >
                    Add a verified update
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-4 grid grid-cols-3 gap-2">
                {miniStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-line bg-white/[0.015] px-3 py-4 text-center"
                  >
                    <p className="font-display text-2xl font-medium tracking-tight text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[7px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-white/[0.015] px-4 py-3">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                    Living record
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
                    Updated on verification
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <div>
            <ol className="relative">
              <span
                className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-lime/60 via-line to-transparent sm:left-[9px]"
                aria-hidden="true"
              />

              {journey.map((item, index) => {
                const Icon = typeIcons[item.type] ?? BadgeCheck;

                return (
                  <li
                    key={item.index}
                    className="relative pb-8 pl-8 last:pb-0 sm:pb-10 sm:pl-12"
                  >
                    <span className="absolute left-0 top-2 grid size-[15px] place-items-center rounded-full border border-lime/30 bg-night sm:size-[19px]">
                      <span className="size-1.5 rounded-full bg-lime" />
                    </span>

                    <Reveal delay={index * 0.04}>
                      <div className="group -mt-1 rounded-2xl border border-transparent p-4 transition-colors duration-300 hover:border-line hover:bg-surface/50 sm:p-5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                            <Icon className="size-3.5" />
                            {item.period}
                          </span>
                          <span className="h-px w-4 bg-line" />
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                            {item.category}
                          </span>
                          <span className="ml-auto font-mono text-[8px] text-muted/80">
                            {item.index}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                          <span className="size-1 rounded-full bg-lime/70" />
                          {item.status}
                        </span>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>

            <Reveal className="ml-8 mt-2 sm:ml-12">
              <p className="text-xs leading-relaxed text-muted/80">
                A living record — updated only when details are confirmed.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
