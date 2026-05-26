export function VideoBreakSection() {
  return (
    <section className="relative overflow-hidden md:hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-auto block"
      >
        <source src="/cherry-pouches.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #EEECEA)" }}
      />
    </section>
  );
}
