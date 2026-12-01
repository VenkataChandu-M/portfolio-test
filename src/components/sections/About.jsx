import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import { Reveal } from "../ui/Reveal";

const codeLines = [
  <>
    <span className="text-muted/80">// building with intent</span>
  </>,
  <>
    <span className="text-violet">const</span>{" "}
    <span className="text-lime">venkata</span>{" "}
    <span className="text-ink/30">=</span>{" "}
    <span className="text-ink/50">{"{"}</span>
  </>,
  <>
    {"  "}
    <span className="text-cyan">role</span>
    <span className="text-ink/30">:</span>{" "}
    <span className="text-peach">"Full Stack Developer"</span>
    <span className="text-ink/30">,</span>
  </>,
  <>
    {"  "}
    <span className="text-cyan">studying</span>
    <span className="text-ink/30">:</span>{" "}
    <span className="text-peach">"B.Tech · AI & ML"</span>
    <span className="text-ink/30">,</span>
  </>,
  <>
    {"  "}
    <span className="text-cyan">focus</span>
    <span className="text-ink/30">:</span>{" "}
    <span className="text-ink/40">[</span>
    <span className="text-peach">"AI apps"</span>
    <span className="text-ink/30">, </span>
    <span className="text-peach">"Web platforms"</span>
    <span className="text-ink/40">]</span>
    <span className="text-ink/30">,</span>
  </>,
  <>
    {"  "}
    <span className="text-cyan">stack</span>
    <span className="text-ink/30">:</span>{" "}
    <span className="text-ink/40">[</span>
    <span className="text-peach">"React"</span>
    <span className="text-ink/30">, </span>
    <span className="text-peach">"Node"</span>
    <span className="text-ink/30">, </span>
    <span className="text-peach">"Python"</span>
    <span className="text-ink/40">]</span>
    <span className="text-ink/30">,</span>
  </>,
  <>
    {"  "}
    <span className="text-cyan">mindset</span>
    <span className="text-ink/30">:</span>{" "}
    <span className="text-peach">"learn → build → refine"</span>
    <span className="text-ink/30">,</span>
  </>,
  <>
    {"  "}
    <span className="text-cyan">status</span>
    <span className="text-ink/30">:</span>{" "}
    <span className="text-peach">"open to opportunities"</span>
    <span className="text-ink/30">,</span>
  </>,
  <>
    <span className="text-ink/50">{"};"}</span>
  </>,
];

const stats = [
  { value: "12", label: "Technologies in the stack" },
  { value: "04", label: "Ways I can help" },
  { value: "AI/ML", label: "Academic specialization", compact: true },
  { value: "Open", label: "To opportunities", compact: true },
];

function CodeCard() {
  return (
    <SpotlightCard className="overflow-hidden rounded-3xl border border-line bg-panel shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#ff6b5e]/70" />
          <span className="size-2 rounded-full bg-[#ffd84d]/70" />
          <span className="size-2 rounded-full bg-[#9ed96a]/70" />
        </div>
        <span className="font-mono text-[9px] text-muted">venkata.config.js</span>
        <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-lime">
          <span className="size-1 rounded-full bg-lime" />
          Live
        </span>
      </div>

      <div className="overflow-x-auto p-4 sm:p-5">
        <div className="min-w-[285px] space-y-1.5 font-mono text-[9.5px] leading-[1.8] sm:text-[11px]">
          {codeLines.map((line, index) => (
            <div
              key={index}
              className="grid grid-cols-[1.15rem_1fr] gap-3 whitespace-pre"
            >
              <span className="select-none text-right text-white/15">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-white/60">{line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
        <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
          <span className="size-1.5 rounded-full bg-lime" />
          Open to opportunities
        </span>
        <span className="font-mono text-[8px] text-muted/80">UTF-8</span>
      </div>
    </SpotlightCard>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="section-pad relative overflow-hidden"
      aria-labelledby="about-title"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-lime/[0.04] blur-[130px]"
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        <SectionHeading
          id="about"
          index="01"
          eyebrow="About"
          title={
            <>
              More than a student.{" "}
              <span className="font-serif font-normal italic text-lime">A builder.</span>
            </>
          }
          description="Equal parts curiosity and craft — my work sits where software engineering meets applied intelligence."
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <CodeCard />
              </Reveal>

              <Reveal delay={0.1} className="mt-4 grid grid-cols-3 gap-2">
                {["Full stack", "Applied AI", "UI craft"].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-line bg-surface/50 px-2 py-2.5 text-center font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                  >
                    {item}
                  </div>
                ))}
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.55rem,2.7vw,2.35rem)] font-medium leading-[1.18] tracking-[-0.03em] text-ink">
                I build at the intersection of software and intelligence — and I care about
                the whole picture.
              </p>
            </Reveal>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Reveal delay={0.08}>
                <p className="text-sm leading-relaxed text-muted">
                  I'm a B.Tech student specializing in{" "}
                  <span className="text-ink">Artificial Intelligence & Machine Learning</span>.
                  My curiosity lives across software development, intelligent systems, and the
                  small details that make a product feel considered.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-sm leading-relaxed text-muted">
                  I work with frontend technologies and Python, and I'm constantly building to
                  learn. Whether it's a responsive web experience or an AI-powered experiment,
                  I'm drawn to projects that solve something real.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18}>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Right now, I'm sharpening my full stack skills, exploring applied AI, and looking
                for opportunities to build with people who care about craft.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <a
                href="#skills"
                className="group mt-7 inline-flex items-center gap-3 text-sm font-medium text-lime"
              >
                Explore the stack
                <span className="grid size-7 place-items-center rounded-full border border-lime/25 transition-colors duration-300 group-hover:bg-lime group-hover:text-black">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.24} className="mt-10">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group bg-night p-4 transition-colors duration-300 hover:bg-surface sm:p-5"
                  >
                    <p
                      className={`font-display font-medium tracking-tight text-ink ${
                        stat.compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl"
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[10px] leading-snug text-muted sm:text-[11px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.28} className="mt-8 flex flex-wrap items-center gap-4">
              <span className="h-px w-10 bg-line" aria-hidden="true" />
              <span className="font-serif text-xl italic text-muted">Venkata Chandu</span>
              <span className="flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                <GraduationCap className="size-3 text-lime" />
                B.Tech · AI & ML
              </span>
              <span className="flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                <Sparkles className="size-3 text-lime" />
                Always learning
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
