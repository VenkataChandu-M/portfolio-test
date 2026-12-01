import { Sparkles } from "lucide-react";
import { profile } from "../../data/portfolio";

export default function ProfileCard() {
  return (
    <div className="relative w-full">
      <div
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_60%_20%,rgba(201,255,77,0.16),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(185,163,255,0.12),transparent_55%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#090c08] p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] border border-white/5 bg-[#0a0e08]">
          <div
            className="absolute inset-0 bg-grid-sm opacity-30 [mask-image:radial-gradient(circle_at_50%_40%,black,transparent_72%)]"
            aria-hidden="true"
          />
          <div
            className="absolute -right-20 -top-24 size-72 rounded-full bg-lime/15 blur-[80px]"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-20 size-72 rounded-full bg-violet/15 blur-[90px]"
            aria-hidden="true"
          />

          <div className="absolute left-5 top-5 z-20 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-white/45">
            <span className="size-1 rounded-full bg-lime" />
            Portrait / 01
          </div>
          <div className="absolute right-5 top-5 z-20 grid size-8 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
            <Sparkles className="size-3.5 text-lime" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative grid aspect-square w-[64%] place-items-center">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-[9%] rounded-full border border-dashed border-lime/20 spin-slow" />
              <div className="absolute inset-[20%] rounded-full border border-white/[0.06]" />
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(201,255,77,0.1),transparent_62%)]" />
              <div
                className="absolute -bottom-2 left-1/2 h-10 w-[55%] -translate-x-1/2 rounded-[100%] bg-lime/20 blur-2xl"
                aria-hidden="true"
              />
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="relative size-full rounded-full object-cover"
                  width="400"
                  height="400"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              ) : (
                <span className="relative bg-gradient-to-b from-white via-white/90 to-white/35 bg-clip-text font-serif text-[clamp(5rem,10vw,8.5rem)] italic leading-none text-transparent">
                  VC
                </span>
              )}
              <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_24px_rgba(201,255,77,0.9)]" />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.34em] text-white/55">
                Code × Intelligence
              </span>
            </div>
          </div>

          <div className="absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-xl sm:inset-x-5 sm:bottom-5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-medium text-white sm:text-[15px]">
                  {profile.name}
                </p>
                <p className="mt-1 truncate font-mono text-[8px] uppercase tracking-[0.18em] text-white/50 sm:text-[9px]">
                  {profile.roleShort}
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-lime/25 bg-lime/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                <span className="size-1 rounded-full bg-lime pulse-soft" />
                Open
              </span>
            </div>
          </div>

          <span className="absolute left-4 top-1/2 h-5 w-px bg-white/15" aria-hidden="true" />
          <span className="absolute bottom-24 right-4 h-5 w-px bg-white/15" aria-hidden="true" />
        </div>
      </div>

      <div className="float-y absolute -right-3 top-[24%] z-30 hidden items-center gap-2 rounded-full border border-white/10 bg-[#0c100b]/90 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/70 shadow-xl backdrop-blur-md sm:flex lg:-right-6">
        <span className="text-lime">✦</span> B.Tech · AI &amp; ML
      </div>

      <div className="float-y-delayed absolute -left-3 bottom-[28%] z-30 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0c100b]/90 px-4 py-3 shadow-xl backdrop-blur-md sm:flex lg:-left-6">
        <span className="grid size-8 place-items-center rounded-full bg-lime/10 text-lime">
          <Sparkles className="size-3.5" />
        </span>
        <span>
          <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-white/60">
            Currently
          </span>
          <span className="mt-0.5 block text-[11px] font-medium text-white/80">
            Building intelligent web apps
          </span>
        </span>
      </div>
    </div>
  );
}
