import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { navLinks, profile } from "../../data/portfolio";
import Logo from "../ui/Logo";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

const sectionIds = navLinks.map((link) => link.id);

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");

    if (open) {
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
    } else {
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !open) return;

      const menu = menuRef.current;
      if (!menu) return;

      const focusables = [
        toggleRef.current,
        ...menu.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter(Boolean);

      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || (!menu.contains(current) && current !== first)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || (!menu.contains(current) && current !== first)) {
        event.preventDefault();
        first.focus();
      }
    };

    if (open) window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const frame = requestAnimationFrame(() => {
      menuRef.current?.querySelector("a[href]")?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="shell pt-3 sm:pt-4">
          <div
            className={`flex items-center justify-between gap-4 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4 ${
              solid
                ? "border border-line/80 bg-night/80 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                : "border border-transparent bg-transparent"
            }`}
          >
            <Logo />

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-0.5 rounded-full border border-white/[0.05] bg-white/[0.02] p-1 lg:flex"
            >
              {navLinks.map((link) => {
                const isActive = active === link.id;

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    ) : null}
                    <span className="relative flex items-center gap-1.5">
                      {isActive ? (
                        <span className="size-1 rounded-full bg-lime" />
                      ) : null}
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <span className="hidden items-center gap-2 rounded-full border border-line/80 bg-white/[0.02] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted xl:flex">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
                </span>
                Available
              </span>

              <a
                href="#contact"
                className="hidden items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-white sm:inline-flex"
              >
                Let's talk
                <ArrowUpRight className="size-3.5" />
              </a>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                className="grid size-10 place-items-center rounded-xl border border-line/80 bg-white/[0.02] text-ink transition-colors hover:border-lime/30 hover:text-lime lg:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-night/95 backdrop-blur-2xl" />

            <div className="relative flex h-full flex-col px-5 pb-8 pt-24 sm:px-8 sm:pt-28">
              <div className="flex-1 overflow-y-auto">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                  Menu
                </p>

                <nav aria-label="Mobile navigation" className="mt-5">
                  <ul>
                    {navLinks.map((link, index) => (
                      <motion.li
                        key={link.id}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.06 * index + 0.08,
                          duration: 0.5,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <a
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between border-b border-line/70 py-4"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-mono text-[10px] text-lime">
                              0{index + 1}
                            </span>
                            <span className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                              {link.label}
                            </span>
                          </span>
                          <ArrowUpRight className="size-5 text-muted transition-colors group-hover:text-lime" />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42, duration: 0.5 }}
                  className="mt-9"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                    Get in touch
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-2 inline-block font-display text-lg text-ink underline decoration-line underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
                  >
                    {profile.email}
                  </a>

                  <div className="mt-6 flex items-center gap-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub profile"
                      className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.02] text-muted transition-colors hover:border-lime/30 hover:text-lime"
                    >
                      <GithubIcon className="size-4" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn profile"
                      className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.02] text-muted transition-colors hover:border-lime/30 hover:text-lime"
                    >
                      <LinkedinIcon className="size-4" />
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label="Send an email"
                      className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.02] text-muted transition-colors hover:border-lime/30 hover:text-lime"
                    >
                      <Mail className="size-4" />
                    </a>
                  </div>
                </motion.div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-line/70 pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-lime" />
                  Open to opportunities
                </span>
                <span>© {new Date().getFullYear()}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
