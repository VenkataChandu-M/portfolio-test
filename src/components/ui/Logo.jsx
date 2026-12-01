export default function Logo({ className = "", compact = false }) {
  return (
    <a
      href="#home"
      className={`group flex shrink-0 items-center gap-2.5 ${className}`}
    >
      <span
        className="relative grid size-9 place-items-center rounded-xl bg-lime text-[13px] font-bold text-black transition-transform duration-300 group-hover:-rotate-3"
      >
        VC
        <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-night" />
      </span>
      {!compact ? (
        <span className="hidden leading-none min-[380px]:block">
          <span className="block font-display text-[13px] font-semibold tracking-tight text-ink">
            Venkata Chandu
          </span>
          <span
            className="mt-1 block font-mono text-[8px] uppercase tracking-[0.22em] text-muted"
          >
            Developer / AI
          </span>
        </span>
      ) : null}
      <span className="sr-only">— home</span>
    </a>
  );
}
