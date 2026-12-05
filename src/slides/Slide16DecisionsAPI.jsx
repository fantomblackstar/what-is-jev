import SlideLayout from "../components/presentation/SlideLayout";
import { slides } from "../data/slides";

export default function Slide16DecisionsAPI() {
  const slide = slides[15];
  return (
    <SlideLayout slide={slide} tone="violet">
      <>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
              OpenAI Decisions API
            </span>
            <h2 className="my-5 text-4xl font-semibold leading-tight tracking-[-.05em] lg:text-5xl">
              Powered by
              <br />
              GPT-6 Luna
            </h2>
            <p className="text-xl leading-relaxed text-stone-600">
              Text, images, and structured data in.
              <br />
              Choices, scores, and probabilities out.
            </p>
            <p>
              Designed for fast decisions in applications and AI agents,
              addressing many of the same problems as Jev.
            </p>
          </div>
          <div className="space-y-5 border-l-2 border-violet-200 pl-7 [&>div]:rounded-2xl [&>div]:bg-white/65 [&>div]:p-5 [&_h2]:mt-2 [&_h2]:text-2xl [&_h2]:font-medium">
            {[
              ["SEP 29, 2026", "Initial preview"],
              ["OCT 06, 2026", "Public beta"],
              ["OCT 22, 2026", "General availability"],
            ].map(([d, t]) => (
              <div key={d}>
                <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
                  {d}
                </span>
                <h2>{t}</h2>
              </div>
            ))}
          </div>
        </div>
      </>
    </SlideLayout>
  );
}
