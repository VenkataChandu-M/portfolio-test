import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Atom,
  Binary,
  Braces,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  LayoutTemplate,
  Network,
  Palette,
  Route,
  Server,
  Terminal,
} from "lucide-react";
import { skillFilters, skills } from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import { Reveal } from "../ui/Reveal";

const iconMap = {
  python: Terminal,
  cpp: Binary,
  javascript: Braces,
  react: Atom,
  html: LayoutTemplate,
  css: Palette,
  node: Server,
  express: Route,
  sql: Database,
  git: GitBranch,
  ai: BrainCircuit,
  api: Network,
};

const EASE = [0.22, 1, 0.36, 1];

export default function Skills() {
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();

  const filteredSkills = useMemo(
    () => (filter === "All" ? skills : skills.filter((skill) => skill.category === filter)),
    [filter],
  );

  return (
    <section
      id="skills"
      className="section-pad relative overflow-hidden border-t border-line/60"
      aria-labelledby="skills-title"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-violet/[0.04] blur-[140px]"
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        <SectionHeading
          id="skills"
          index="02"
          eyebrow="Skills & Technologies"
          title={
            <>
              A stack chosen for the{" "}
              <span className="font-serif font-normal italic text-lime">full picture.</span>
            </>
          }
          description="Twelve tools I reach for to design, build, and ship — from the first component to the last API call."
        />

        <Reveal
          delay={0.12}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {skillFilters.map((item) => {
              const isActive = filter === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={isActive}
                  className={`relative rounded-full border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "border-lime/30 text-black"
                      : "border-line text-muted hover:border-line-bright hover:text-ink"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="skill-filter"
                      className="absolute inset-0 rounded-full bg-lime"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative">{item}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            <span className="text-lime">{String(filteredSkills.length).padStart(2, "0")}</span>{" "}
            tools shown
          </p>
        </Reveal>

        <motion.div
          layout={!reduce}
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredSkills.map((skill) => {
              const Icon = iconMap[skill.icon] ?? Code2;
              const originalIndex = skills.findIndex((item) => item.name === skill.name) + 1;

              return (
                <motion.article
                  key={skill.name}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: EASE }}
                >
                  <SpotlightCard className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 p-5 transition-colors duration-300 hover:border-lime/25 hover:bg-surface sm:p-6">
                    <div className="relative z-10 flex items-start justify-between">
                      <span
                        className="grid size-11 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03]"
                        style={{ color: skill.accent }}
                      >
                        <Icon className="size-5" strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-[9px] text-muted/80">
                        {String(originalIndex).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative z-10 mt-9 sm:mt-12">
                      <h3 className="font-display text-lg font-medium tracking-tight text-ink sm:text-xl">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-muted sm:text-xs">
                        {skill.blurb}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 flex items-center justify-between gap-2 border-t border-line/80 pt-4">
                      <span className="truncate font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                        {skill.category}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                    </div>

                    <span
                      className="pointer-events-none absolute -right-10 -top-10 z-0 size-28 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                      style={{ backgroundColor: skill.accent }}
                      aria-hidden="true"
                    />
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Tools change. The habit of learning doesn't.
          </p>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-lime"
          >
            See how I use them
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
