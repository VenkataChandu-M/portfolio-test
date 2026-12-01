import {
  Activity,
  ArrowUpRight,
  FileText,
  Paperclip,
  Plus,
  Search,
  Send,
  Sparkles,
} from "lucide-react";

function WindowDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="size-1.5 rounded-full bg-[#ff6b5e]/70" />
      <span className="size-1.5 rounded-full bg-[#ffd84d]/70" />
      <span className="size-1.5 rounded-full bg-[#9ed96a]/70" />
    </div>
  );
}

const notes = [
  { tag: "Cognitive science", title: "How memory shapes retrieval", color: "#c9ff4d" },
  { tag: "Product", title: "Designing for calm focus", color: "#b9a3ff" },
  { tag: "Systems", title: "The case for source-aware AI", color: "#7ee7d2" },
];

function CortexCover() {
  return (
    <div
      className="relative h-full w-full bg-[radial-gradient(circle_at_75%_15%,rgba(201,255,77,0.13),transparent_45%),radial-gradient(circle_at_15%_85%,rgba(185,163,255,0.08),transparent_45%)] p-3 sm:p-5"
      aria-hidden="true"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0a0d08]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2.5 sm:px-4">
          <WindowDots />
          <div className="ml-2 flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1">
            <span className="size-1.5 rounded-full bg-lime/70" />
            <span className="truncate font-mono text-[8px] text-white/35">
              cortex.app / workspace
            </span>
          </div>
          <span className="hidden rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[7px] text-white/30 sm:block">
            ⌘ K
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[44px_1fr] sm:grid-cols-[52px_1fr_0.78fr]">
          <aside className="flex flex-col items-center gap-3 border-r border-white/[0.06] py-3">
            <span className="grid size-6 place-items-center rounded-md bg-lime text-[8px] font-bold text-black">
              C
            </span>
            <span className="grid size-6 place-items-center rounded-md bg-white/[0.06] text-lime">
              <Search className="size-3" />
            </span>
            <span className="grid size-6 place-items-center rounded-md text-white/30">
              <FileText className="size-3" />
            </span>
            <span className="grid size-6 place-items-center rounded-md text-white/30">
              <Sparkles className="size-3" />
            </span>
            <span className="mt-auto size-6 rounded-full border border-white/10 bg-gradient-to-br from-violet/50 to-lime/30" />
          </aside>

          <div className="min-w-0 border-r border-white/[0.06] p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-[10px] font-medium text-white/80 sm:text-xs">
                  Research notes
                </p>
                <p className="mt-0.5 font-mono text-[6px] uppercase tracking-[0.14em] text-white/25 sm:text-[7px]">
                  12 connected sources
                </p>
              </div>
              <span className="grid size-5 place-items-center rounded border border-white/10 bg-white/[0.03] text-white/40">
                <Plus className="size-2.5" />
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {notes.map((note, index) => (
                <div
                  key={note.title}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="size-1 rounded-full"
                      style={{ backgroundColor: note.color }}
                    />
                    <span className="font-mono text-[6px] uppercase tracking-[0.14em] text-white/30">
                      {note.tag}
                    </span>
                    <span className="ml-auto font-mono text-[6px] text-white/20">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[9px] font-medium leading-snug text-white/70">
                    {note.title}
                  </p>
                  <div className="mt-1.5 space-y-1">
                    <div className="h-1 w-[85%] rounded-full bg-white/[0.06]" />
                    <div className="h-1 w-[58%] rounded-full bg-white/[0.04]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden flex-col p-3 sm:flex sm:p-4">
            <div className="flex items-center gap-1.5 text-lime">
              <Sparkles className="size-3" />
              <span className="font-mono text-[7px] uppercase tracking-[0.16em]">
                AI summary
              </span>
            </div>
            <p className="mt-3 text-[9px] leading-relaxed text-white/45">
              Your notes point to one theme: retrieval works best when context stays visible.
            </p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1 w-full rounded-full bg-white/[0.07]" />
              <div className="h-1 w-[88%] rounded-full bg-white/[0.06]" />
              <div className="h-1 w-[64%] rounded-full bg-white/[0.04]" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {["Memory", "RAG", "Agents"].map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/[0.07] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[6px] text-white/40"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="mt-auto flex items-center justify-between rounded-md bg-lime px-2.5 py-2 text-[8px] font-semibold text-black">
              Synthesize
              <ArrowUpRight className="size-2.5" />
            </span>
          </div>
        </div>
      </div>

      <span className="absolute bottom-2 right-2 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[7px] uppercase tracking-[0.14em] text-white/40 backdrop-blur">
        Concept interface
      </span>
    </div>
  );
}

const stats = [
  { label: "Active users", value: "12.4k", delta: "+18.2%", color: "text-cyan" },
  { label: "Conversion", value: "4.86%", delta: "+2.4%", color: "text-violet" },
  { label: "Retention", value: "71.3%", delta: "+6.1%", color: "text-lime" },
];

function PulseCover() {
  return (
    <div
      className="relative h-full w-full bg-[radial-gradient(circle_at_80%_10%,rgba(185,163,255,0.18),transparent_48%),radial-gradient(circle_at_10%_90%,rgba(126,231,210,0.1),transparent_45%)] p-3 sm:p-5"
      aria-hidden="true"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0a0c0a]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2.5 sm:px-4">
          <WindowDots />
          <span className="ml-2 flex items-center gap-1.5 font-display text-[9px] font-medium text-white/70">
            <span className="grid size-4 place-items-center rounded bg-violet/20 text-violet">
              <Activity className="size-2.5" />
            </span>
            Pulse
          </span>
          <div className="ml-auto flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-0.5 font-mono text-[6px] uppercase tracking-wider">
            <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-white/70">7d</span>
            <span className="px-1.5 py-0.5 text-white/30">30d</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-2.5 sm:gap-2 sm:p-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2 sm:p-2.5"
            >
              <p className="truncate font-mono text-[6px] uppercase tracking-[0.12em] text-white/30">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-xs font-medium text-white/85 sm:text-sm">
                {stat.value}
              </p>
              <p className={`mt-0.5 font-mono text-[6px] ${stat.color}`}>{stat.delta}</p>
            </div>
          ))}
        </div>

        <div className="mx-2.5 flex min-h-0 flex-1 flex-col rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 sm:mx-3 sm:p-3">
          <div className="flex items-center justify-between">
            <p className="font-display text-[8px] font-medium text-white/60">Revenue pulse</p>
            <span className="flex items-center gap-1 font-mono text-[6px] uppercase tracking-wider text-white/25">
              <span className="size-1 rounded-full bg-lime" /> Live
            </span>
          </div>
          <div className="relative mt-2 min-h-[70px] flex-1 overflow-hidden">
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3].map((line) => (
                <span key={line} className="h-px w-full bg-white/[0.04]" />
              ))}
            </div>
            <svg
              viewBox="0 0 320 110"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="pulse-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b9a3ff" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#b9a3ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 88 C 24 86, 34 58, 62 68 S 102 92, 132 56 S 178 38, 208 54 S 260 18, 320 28 L 320 110 L 0 110 Z"
                fill="url(#pulse-fill)"
              />
              <path
                d="M0 88 C 24 86, 34 58, 62 68 S 102 92, 132 56 S 178 38, 208 54 S 260 18, 320 28"
                fill="none"
                stroke="#c8b8ff"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="208" cy="54" r="2.6" fill="#c9ff4d" />
              <circle cx="208" cy="54" r="6" fill="none" stroke="#c9ff4d" strokeOpacity="0.25" />
            </svg>
          </div>
          <div className="mt-1 flex justify-between font-mono text-[6px] uppercase tracking-wider text-white/20">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2 sm:px-4">
          <span className="font-mono text-[6px] uppercase tracking-[0.16em] text-white/25">
            Demo data · concept UI
          </span>
          <span className="flex items-center gap-1 font-mono text-[6px] uppercase tracking-wider text-white/30">
            <span className="size-1 rounded-full bg-cyan" /> Updated now
          </span>
        </div>
      </div>
    </div>
  );
}

function AetherCover() {
  return (
    <div
      className="relative h-full w-full bg-[radial-gradient(circle_at_75%_20%,rgba(255,180,138,0.16),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(185,163,255,0.12),transparent_50%)] p-3 sm:p-5"
      aria-hidden="true"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b0a09]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2.5 sm:px-4">
          <WindowDots />
          <span className="ml-2 flex items-center gap-1.5">
            <span className="grid size-4 place-items-center rounded-full bg-gradient-to-br from-peach to-violet text-[7px] font-bold text-black">
              A
            </span>
            <span className="font-display text-[9px] font-medium text-white/70">Aether</span>
          </span>
          <span className="ml-auto rounded-full border border-peach/20 bg-peach/10 px-2 py-0.5 font-mono text-[6px] uppercase tracking-[0.14em] text-peach">
            Design copilot
          </span>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-hidden p-3 sm:p-4">
          <div className="flex justify-end">
            <p className="max-w-[85%] rounded-2xl rounded-tr-sm border border-white/[0.07] bg-white/[0.05] px-3 py-2 text-[9px] leading-relaxed text-white/60">
              Turn this brief into a build plan for a habit tracker.
            </p>
          </div>

          <div className="flex items-start gap-2">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-peach to-violet text-peach">
              <Sparkles className="size-2.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] leading-relaxed text-white/50">
                Here's a direction. I'd keep the first version focused:
              </p>
              <div className="mt-2 grid gap-1.5">
                {[
                  ["01", "Define the core loop", "check-in → streak → reflect"],
                  ["02", "Design a calm dashboard", "today view + gentle progress"],
                  ["03", "Ship a tiny API", "habits, logs, auth"],
                ].map(([number, title, subtitle]) => (
                  <div
                    key={number}
                    className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2 py-1.5"
                  >
                    <span className="font-mono text-[6px] text-peach">{number}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-[8px] font-medium text-white/65">
                        {title}
                      </span>
                      <span className="block truncate font-mono text-[6px] text-white/25">
                        {subtitle}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto size-2.5 shrink-0 text-white/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[6px] uppercase tracking-[0.14em] text-white/25">
            <span className="size-1 rounded-full bg-peach pulse-soft" />
            Aether is thinking
          </div>
        </div>

        <div className="m-3 mt-0 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 sm:m-4 sm:mt-0">
          <Paperclip className="size-2.5 shrink-0 text-white/25" />
          <span className="min-w-0 flex-1 truncate text-[8px] text-white/30">
            Describe what you want to build…
          </span>
          <span className="grid size-5 shrink-0 place-items-center rounded-md bg-peach text-black">
            <Send className="size-2.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

const covers = {
  cortex: CortexCover,
  pulse: PulseCover,
  aether: AetherCover,
};

export default function ProjectCover({ variant }) {
  const Cover = covers[variant] ?? CortexCover;

  return (
    <div className="relative h-full min-h-[280px] w-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#070a06]">
      <Cover />
    </div>
  );
}
