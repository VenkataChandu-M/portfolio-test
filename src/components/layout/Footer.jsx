import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { footerLinks, profile } from "../../data/portfolio";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import Logo from "../ui/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-[#070a06]">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-lime/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="shell relative z-10 py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_0.75fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Full stack developer and AI/ML enthusiast building thoughtful digital products
              at the intersection of code and intelligence.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
              <span className="size-1.5 rounded-full bg-lime" />
              {profile.availability}
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="mt-5 flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-lime"
            >
              <Mail className="size-4" />
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Navigate
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <span className="size-1 rounded-full bg-line transition-colors group-hover:bg-lime" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Connect
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                  <ArrowUpRight className="size-3 text-muted/40 transition-colors group-hover:text-lime" />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                  <ArrowUpRight className="size-3 text-muted/40 transition-colors group-hover:text-lime" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Mail className="size-4" />
                  Email
                  <ArrowUpRight className="size-3 text-muted/40 transition-colors group-hover:text-lime" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            © {year} Venkata Chandu Marasu
          </p>
          <p className="text-xs text-muted">
            Designed &amp; built with intention — React, Tailwind, Framer Motion.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-lime"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="relative z-0 select-none overflow-hidden">
        <p className="text-outline pointer-events-none whitespace-nowrap text-center font-display text-[clamp(4.5rem,18vw,16rem)] font-bold uppercase leading-[0.72] tracking-[-0.06em]">
          Venkata
          <span className="text-lime/25" style={{ WebkitTextStroke: "0" }}>
            .
          </span>
        </p>
      </div>
    </footer>
  );
}
