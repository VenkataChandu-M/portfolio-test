const marqueeItems = [
  "Full Stack Development",
  "Applied AI / ML",
  "React + Node",
  "Python",
  "Creative Engineering",
  "Open Source",
];

export default function Marquee() {
  return (
    <div
      className="marquee relative z-10 overflow-hidden border-y border-black/10 bg-lime py-4 text-black"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {marqueeItems.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center gap-6 pr-6">
                <span className="font-display text-sm font-semibold uppercase tracking-[0.06em] sm:text-base">
                  {item}
                </span>
                <span className="text-[11px] opacity-70">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
