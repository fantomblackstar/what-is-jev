import { sources } from "../../data/sources";
const tones = {
  blue: "from-[#edf0ff] via-canvas to-[#eaf3f0]",
  violet: "from-[#f0eafb] via-canvas to-[#edeffc]",
  teal: "from-[#e6f3ed] via-canvas to-[#edf1fd]",
  peach: "from-[#faeadd] via-canvas to-[#f2eafa]",
};
const dots = {
  blue: "bg-cobalt",
  violet: "bg-violet-500",
  teal: "bg-teal",
  peach: "bg-coral",
};
export default function SlideLayout({ slide, tone = "blue", children }) {
  return (
    <main
      className={`slide-enter relative isolate flex flex-1 flex-col overflow-hidden bg-linear-to-br ${tones[tone]} px-[6%] pt-7 pb-4 lg:px-[7%] lg:pt-6 2xl:pt-10`}
      aria-label={slide.title.replaceAll("\n", " ")}
    >
      <div
        className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[28.125rem] rounded-full border border-white/70"
        aria-hidden="true"
      />
      <div className="mb-4 flex items-center gap-3">
        <span className={`h-1.5 w-6 rounded-full ${dots[tone]}`} />
        <span className="text-[0.6875rem] font-semibold tracking-[.16em] text-stone-500 uppercase">
          {slide.section}
        </span>
      </div>
      <h1 className="max-w-6xl text-[clamp(2.125rem,3.6vw,3.625rem)] leading-[1.07] font-semibold tracking-[-.055em] whitespace-pre-line">
        {slide.title}
      </h1>
      <div className="relative flex flex-1 flex-col justify-center py-7 lg:py-5">
        {children}
      </div>
      <div className="mt-auto space-y-1 text-[0.625rem] leading-relaxed text-stone-500 lg:text-[0.6875rem]">
        {slide.source && (
          <a
            className="block w-fit underline decoration-stone-300 underline-offset-3 hover:text-cobalt"
            href={sources[slide.source][1]}
            target="_blank"
            rel="noreferrer"
          >
            {sources[slide.source][0]}
          </a>
        )}
        {slide.note && <p>{slide.note}</p>}
      </div>
    </main>
  );
}
