export default function BackgroundFX() {
  return (
    <>
      <div
        aria-hidden="true"
        className="noise pointer-events-none fixed inset-0 z-[65] opacity-[0.028] mix-blend-soft-light"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(201,255,77,0.025),transparent_55%)]"
      />
    </>
  );
}
