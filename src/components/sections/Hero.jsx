import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../../data/portfolio";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import ProfileCard from "../ui/ProfileCard";
import { MaskedLine } from "../ui/Reveal";

const EASE = [0.22, 1, 0.36, 1];

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_50%_28%,black_10%,transparent_72%)]" />
      <div className="absolute -right-[14%] -top-[20%] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(201,255,77,0.14),transparent_66%)] blur-2xl" />
      <div className="absolute -bottom-[24%] -left-[12%] size-[540px] rounded-full bg-[radial-gradient(circle,rgba(185,163,255,0.12),transparent_66%)] blur-2xl" />
      <div className="float-y absolute right-[9%] top-[21%] size-2 rounded-full bg-lime/70 shadow-[0_0_30px_rgba(201,255,77,0.65)]" />
      <span className="absolute left-[4.5%] top-[30%] hidden h-9 w-px bg-white/10 sm:block" />
      <span className="absolute right-[4.5%] bottom-[26%] hidden h-9 w-px bg-white/10 sm:block" />
      <span className="absolute left-[5%] top-[38%] hidden font-mono text-[9px] text-white/20 sm:block">
        +
      </span>
      <span className="absolute right-[5%] top-[18%] hidden font-mono text-[9px] text-white/20 sm:block">
        +
      </span>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night to-transparent" />
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 900], [0, 90]);

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <HeroBackground />

      <div className="shell relative z-10 flex min-h-[calc(100svh-7rem)] flex-col justify-center py-10 sm:py-12 lg:py-14">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 xl:gap-16">
          <div className="min-w-0">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
                </span>
                {profile.availability}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                {profile.name}
              </span>
              <span className="hidden h-px w-6 bg-line md:block" />
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted md:inline">
                {profile.role}
              </span>
            </motion.div>

            <h1
              aria-label="Building the future with code and intelligence."
              className="mt-8 whitespace-nowrap font-display text-[clamp(2.7rem,7.5vw,7.6rem)] font-medium uppercase leading-[0.85] tracking-[-0.045em] text-ink"
            >
              <MaskedLine delay={0.06}>Building</MaskedLine>
              <MaskedLine delay={0.14}>The future</MaskedLine>
              <MaskedLine delay={0.22}>
                With <span className="text-lime">code</span>{" "}
                <span className="text-ink/45">&amp;</span>
              </MaskedLine>
              <MaskedLine
                delay={0.3}
                className="font-serif text-[1.02em] font-normal italic normal-case tracking-[-0.03em] text-ink"
              >
                Intelligence<span className="text-lime">.</span>
              </MaskedLine>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
              className="mt-7 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
            >
              I'm a developer passionate about building{" "}
              <span className="text-ink">intelligent applications</span>, creative digital
              experiences, and <span className="text-ink">AI-powered solutions</span>.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.58, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-lime px-5 py-3.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-white sm:px-6"
              >
                Explore My Work
                <span className="grid size-6 place-items-center rounded-full bg-black/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                  <ArrowDownRight className="size-3.5" />
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-lime/40 hover:bg-white/[0.03] sm:px-6"
              >
                Let's Connect
                <ArrowUpRight className="size-4 text-lime transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
            className="mx-auto w-full max-w-[430px] lg:ml-auto"
          >
            <motion.div style={reduce ? undefined : { y: visualY }}>
              <ProfileCard />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line/70 pt-6 lg:mt-16"
        >
          <a
            href="#about"
            className="group flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink"
          >
            <span className="relative h-8 w-px overflow-hidden bg-line">
              {reduce ? null : (
                <motion.span
                  className="absolute inset-x-0 top-0 h-3 bg-lime"
                  animate={{ y: [-12, 32], opacity: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </span>
            Scroll to explore
          </a>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lime/30 hover:text-lime"
            >
              <GithubIcon className="size-3.5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lime/30 hover:text-lime"
            >
              <LinkedinIcon className="size-3.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lime/30 hover:text-lime"
            >
              <Mail className="size-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
