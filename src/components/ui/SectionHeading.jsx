import { Reveal } from "./Reveal";

export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  className = "",
}) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-lime">
            {index}
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-16">
        <Reveal delay={0.08}>
          <h2
            id={`${id}-title`}
            className="max-w-4xl font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink"
          >
            {title}
          </h2>
        </Reveal>

        {description ? (
          <Reveal delay={0.16} className="lg:pb-1.5">
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:ml-auto">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
