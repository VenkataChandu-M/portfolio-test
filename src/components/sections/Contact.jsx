import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Lock,
  Send,
} from "lucide-react";
import { profile, projectTypes } from "../../data/portfolio";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { Reveal } from "../ui/Reveal";

const fieldClass =
  "w-full rounded-xl border border-line bg-white/[0.02] px-3.5 py-3 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-lime/40 focus:bg-white/[0.03] focus:outline-none focus:ring-2 focus:ring-lime/10";

const labelClass =
  "mb-2 block font-mono text-[8px] uppercase tracking-[0.16em] text-muted";

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.02] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-lime/30 hover:text-lime"
      >
        {copied ? <Check className="size-3 text-lime" /> : <Copy className="size-3" />}
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [focusForm, setFocusForm] = useState(false);
  const successRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (sent) {
      successRef.current?.focus();
    } else if (focusForm) {
      nameRef.current?.focus();
      setFocusForm(false);
    }
  }, [sent, focusForm]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry${form.project ? ` — ${form.project}` : ""}`,
    );
    const body = encodeURIComponent(
      `Hi Venkata,\n\n${form.message}\n\nProject type: ${form.project || "Not specified"}\n\n— ${form.name}\n${form.email}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="flex min-h-[440px] flex-col items-center justify-center rounded-3xl border border-line bg-night/70 p-6 text-center shadow-[0_30px_80px_-50px_rgba(0,0,0,1)] backdrop-blur-sm focus:outline-none sm:p-8"
        role="status"
        aria-live="polite"
      >
        <span className="grid size-14 place-items-center rounded-full border border-lime/20 bg-lime/10 text-lime">
          <Check className="size-6" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.03em] text-ink">
          Your message is ready.
        </h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
          Your email app should be opening with everything filled in. If it doesn't, write to
          me directly.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-lime underline decoration-lime/30 underline-offset-4 transition-colors hover:decoration-lime"
        >
          {profile.email}
          <ArrowUpRight className="size-4" />
        </a>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setFocusForm(true);
          }}
          className="mt-7 font-mono text-[9px] uppercase tracking-[0.16em] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-lime"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-night/70 p-5 shadow-[0_30px_80px_-50px_rgba(0,0,0,1)] backdrop-blur-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-sm font-medium text-ink">Start a conversation</p>
        <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          <span className="size-1.5 rounded-full bg-lime" />
          No spam, ever
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Your name
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Alex Morgan"
              autoComplete="name"
              required
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="alex@company.com"
              autoComplete="email"
              required
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-project" className={labelClass}>
            What are you building?
          </label>
          <div className="relative">
            <select
              id="contact-project"
              name="project"
              value={form.project}
              onChange={handleChange}
              className={`${fieldClass} appearance-none pr-10 ${
                form.project ? "text-ink" : "text-muted/80"
              }`}
            >
              <option value="">Select a project type</option>
              {projectTypes.map((type) => (
                <option key={type} value={type} className="bg-panel text-ink">
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted/60" />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Tell me about it
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="A few lines about the idea, the goal, and what success looks like…"
            required
            className={`${fieldClass} min-h-[120px] resize-y`}
          />
        </div>

        <button
          type="submit"
          className="group flex w-full items-center justify-between rounded-xl bg-lime px-4 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white"
        >
          Send message
          <span className="grid size-7 place-items-center rounded-full bg-black/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <Send className="size-3.5" />
          </span>
        </button>
      </form>

      <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-muted/80">
        <Lock className="mt-0.5 size-3 shrink-0" />
        This form opens your email app. Nothing is stored on this site.
      </p>
    </div>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative pb-24 pt-0 sm:pb-32 lg:pb-40"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface/60 p-5 sm:rounded-[2.5rem] sm:p-8 lg:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-32 size-[420px] rounded-full bg-lime/[0.08] blur-[120px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-40 -left-24 size-[420px] rounded-full bg-violet/[0.08] blur-[120px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div>
              <Reveal>
                <div className="flex items-center gap-4 sm:gap-5">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-lime">
                    06
                  </span>
                  <span className="h-px w-12 bg-line" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    Contact
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h2
                  id="contact-title"
                  aria-label="Have an idea? Let's build something amazing."
                  className="mt-8 font-display text-[clamp(2.6rem,5vw,4.7rem)] font-medium leading-[0.96] tracking-[-0.045em] text-ink"
                >
                  Have an idea?
                  <br />
                  <span className="font-serif font-normal italic text-lime">Let's build</span>
                  <br />
                  something amazing.
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
                  Whether it's a full stack product, an AI experiment, or a role where I can
                  learn and contribute — my inbox is open.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-8">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Email me at
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-display text-lg text-ink underline decoration-line underline-offset-4 transition-colors hover:text-lime hover:decoration-lime sm:text-xl"
                    >
                      {profile.email}
                    </a>
                    <CopyEmailButton />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.015] p-4 transition-colors duration-300 hover:border-lime/30 hover:bg-white/[0.03]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:text-lime">
                      <GithubIcon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-ink">GitHub</span>
                      <span className="mt-0.5 block truncate font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                        {profile.githubHandle}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted/40 transition-colors group-hover:text-lime" />
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.015] p-4 transition-colors duration-300 hover:border-lime/30 hover:bg-white/[0.03]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:text-lime">
                      <LinkedinIcon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-ink">LinkedIn</span>
                      <span className="mt-0.5 block truncate font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                        {profile.linkedinHandle}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted/40 transition-colors group-hover:text-lime" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                    <span className="size-1.5 rounded-full bg-lime" />
                    {profile.availability}
                  </span>
                  <span className="text-xs text-muted">
                    Internships · Freelance · Collaborations
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
