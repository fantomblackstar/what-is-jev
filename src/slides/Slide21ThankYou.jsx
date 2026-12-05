export default function Slide21ThankYou() {
  return (
    <main
      aria-label="Thank you for watching. Any questions?"
      className="slide-enter relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#edf0ff] via-canvas to-[#e3f3ec] px-[6%] py-14 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-40 -z-10 size-[35rem] rounded-full border border-violet-200/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[32.5rem] rounded-full border border-teal-200/60"
      />
      <p className="mb-8 text-xs font-semibold tracking-[.2em] text-violet-600 uppercase">
        Over to you
      </p>
      <h1 className="bg-linear-to-r from-cobalt via-violet-600 to-teal bg-clip-text text-[clamp(2.875rem,8.5vw,7.5rem)] leading-[1.05] font-extrabold tracking-[-.06em] text-transparent">
        Thank you
        <br />
        for watching
      </h1>
      <div
        aria-hidden="true"
        className="my-9 h-1 w-24 rounded-full bg-linear-to-r from-cobalt via-violet-400 to-teal"
      />
      <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] leading-tight font-semibold tracking-[-.04em] text-ink">
        Any questions?
      </h2>
    </main>
  );
}
